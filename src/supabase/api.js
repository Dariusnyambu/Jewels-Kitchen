import { supabase } from './client';

// ── Menu Items ──────────────────────────────────
export async function getMenuItems() {
  const { data, error } = await supabase
    .from('menu_items')
    .select('*')
    .order('category');
  if (error) throw error;
  return data;
}

// ── Catering Bookings ───────────────────────────
export async function submitCateringBooking(booking) {
  const { data, error } = await supabase
    .from('catering_bookings')
    .insert([booking])
    .select()
    .single();
  if (error) throw error;
  return data;
}

// ── Contact Messages ────────────────────────────
export async function submitContactMessage(message) {
  const { data, error } = await supabase
    .from('contact_messages')
    .insert([message])
    .select()
    .single();
  if (error) throw error;
  return data;
}

// ── Orders ──────────────────────────────────────
export async function createOrder(order, items) {
  // Insert order
  const { data: orderData, error: orderError } = await supabase
    .from('orders')
    .insert([order])
    .select()
    .single();
  if (orderError) throw orderError;

  // Insert order items
  const orderItems = items.map(item => ({
    order_id: orderData.id,
    menu_item_id: item.id,
    quantity: item.quantity,
    price: item.price,
  }));

  const { error: itemsError } = await supabase
    .from('order_items')
    .insert(orderItems);
  if (itemsError) throw itemsError;

  return orderData;
}
