"use server"

import { createClient } from "@/lib/supabase/server"
import { NextResponse } from "next/server"

export async function GET() {
  const supabase = await createClient()
  
  const { data: { user }, error: authError } = await supabase.auth.getUser()
  
  if (authError || !user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }
  
  const { data: invoices, error } = await supabase
    .from("invoices")
    .select(`
      *,
      invoice_items (*)
    `)
    .order("created_at", { ascending: false })
  
  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
  
  return NextResponse.json({ invoices })
}

export async function POST(request: Request) {
  const supabase = await createClient()
  
  const { data: { user }, error: authError } = await supabase.auth.getUser()
  
  if (authError || !user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }
  
  const body = await request.json()
  const { client_name, client_email, matter_reference, due_date, notes, items } = body
  
  // Calculate totals
  const subtotal = items.reduce((sum: number, item: { quantity: number; rate: number }) => 
    sum + (item.quantity * item.rate), 0)
  const tax_amount = subtotal * 0.0875 // 8.75% tax
  const total_amount = subtotal + tax_amount
  
  // Create invoice
  const { data: invoice, error: invoiceError } = await supabase
    .from("invoices")
    .insert({
      user_id: user.id,
      client_name,
      client_email,
      matter_reference,
      due_date,
      notes,
      subtotal,
      tax_amount,
      total_amount,
      status: "draft"
    })
    .select()
    .single()
  
  if (invoiceError) {
    return NextResponse.json({ error: invoiceError.message }, { status: 500 })
  }
  
  // Create invoice items
  if (items && items.length > 0) {
    const invoiceItems = items.map((item: { description: string; quantity: number; rate: number }) => ({
      invoice_id: invoice.id,
      description: item.description,
      quantity: item.quantity,
      rate: item.rate,
      amount: item.quantity * item.rate
    }))
    
    const { error: itemsError } = await supabase
      .from("invoice_items")
      .insert(invoiceItems)
    
    if (itemsError) {
      return NextResponse.json({ error: itemsError.message }, { status: 500 })
    }
  }
  
  return NextResponse.json({ invoice }, { status: 201 })
}
