"use server"

import { createClient } from "@/lib/supabase/server"
import { NextResponse } from "next/server"

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const supabase = await createClient()
  const { id } = await params
  
  const { data: { user }, error: authError } = await supabase.auth.getUser()
  
  if (authError || !user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }
  
  const { data: invoice, error } = await supabase
    .from("invoices")
    .select(`
      *,
      invoice_items (*)
    `)
    .eq("id", id)
    .single()
  
  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
  
  return NextResponse.json({ invoice })
}

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const supabase = await createClient()
  const { id } = await params
  
  const { data: { user }, error: authError } = await supabase.auth.getUser()
  
  if (authError || !user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }
  
  const body = await request.json()
  const { client_name, client_email, matter_reference, due_date, notes, status, items } = body
  
  // Calculate totals if items provided
  let updateData: Record<string, unknown> = {
    client_name,
    client_email,
    matter_reference,
    due_date,
    notes,
    status,
    updated_at: new Date().toISOString()
  }
  
  if (items) {
    const subtotal = items.reduce((sum: number, item: { quantity: number; rate: number }) => 
      sum + (item.quantity * item.rate), 0)
    const tax_amount = subtotal * 0.0875
    const total_amount = subtotal + tax_amount
    
    updateData = {
      ...updateData,
      subtotal,
      tax_amount,
      total_amount
    }
  }
  
  // Update invoice
  const { data: invoice, error: invoiceError } = await supabase
    .from("invoices")
    .update(updateData)
    .eq("id", id)
    .select()
    .single()
  
  if (invoiceError) {
    return NextResponse.json({ error: invoiceError.message }, { status: 500 })
  }
  
  // Update items if provided
  if (items) {
    // Delete existing items
    await supabase
      .from("invoice_items")
      .delete()
      .eq("invoice_id", id)
    
    // Insert new items
    const invoiceItems = items.map((item: { description: string; quantity: number; rate: number }) => ({
      invoice_id: id,
      description: item.description,
      quantity: item.quantity,
      rate: item.rate,
      amount: item.quantity * item.rate
    }))
    
    await supabase
      .from("invoice_items")
      .insert(invoiceItems)
  }
  
  return NextResponse.json({ invoice })
}

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const supabase = await createClient()
  const { id } = await params
  
  const { data: { user }, error: authError } = await supabase.auth.getUser()
  
  if (authError || !user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }
  
  // Delete invoice items first (cascade should handle this, but being explicit)
  await supabase
    .from("invoice_items")
    .delete()
    .eq("invoice_id", id)
  
  // Delete invoice
  const { error } = await supabase
    .from("invoices")
    .delete()
    .eq("id", id)
  
  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
  
  return NextResponse.json({ success: true })
}
