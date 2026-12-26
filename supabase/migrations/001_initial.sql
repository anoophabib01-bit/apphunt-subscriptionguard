-- SubscriptionGuard: Subscription Management Tables

-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- Profiles table
create table if not exists public.profiles (
  id uuid references auth.users on delete cascade primary key,
  email text,
  full_name text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

alter table public.profiles enable row level security;

create policy "Users can view own profile" on public.profiles
  for select using (auth.uid() = id);
create policy "Users can update own profile" on public.profiles
  for update using (auth.uid() = id);
create policy "Users can insert own profile" on public.profiles
  for insert with check (auth.uid() = id);

-- Subscriptions table
create table public.subscriptions (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users on delete cascade not null,
  service_name text not null,
  amount numeric not null,
  cycle text not null default 'monthly',
  status text not null default 'active',
  next_billing_date text,
  category text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

alter table public.subscriptions enable row level security;

create policy "Users can view own subscriptions" on public.subscriptions
  for select using (auth.uid() = user_id);
create policy "Users can insert own subscriptions" on public.subscriptions
  for insert with check (auth.uid() = user_id);
create policy "Users can update own subscriptions" on public.subscriptions
  for update using (auth.uid() = user_id);
create policy "Users can delete own subscriptions" on public.subscriptions
  for delete using (auth.uid() = user_id);

create index idx_subscriptions_user_id on public.subscriptions(user_id);

-- Savings log table
create table public.savings_log (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users on delete cascade not null,
  subscription_id uuid references public.subscriptions on delete set null,
  action text not null,
  amount_saved numeric,
  date text not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

alter table public.savings_log enable row level security;

create policy "Users can view own savings log" on public.savings_log
  for select using (auth.uid() = user_id);
create policy "Users can insert own savings log" on public.savings_log
  for insert with check (auth.uid() = user_id);

create index idx_savings_log_user_id on public.savings_log(user_id);

-- Auto-create profile on signup
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, email, full_name)
  values (new.id, new.email, new.raw_user_meta_data->>'full_name');
  return new;
end;
$$ language plpgsql security definer;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();
