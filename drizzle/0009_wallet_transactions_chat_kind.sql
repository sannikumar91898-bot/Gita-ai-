-- Chat katauti bhi wallet history me dikhe: kind me 'chat' jodo.
-- (lib/wallet-ledger.ts ab safal chat jawab par kind='chat' likhta hai.)
-- Production DB par chalana hai; tab tak ledger likhai chupchaap fail
-- hogi (recordWalletCharge error nigal leta hai) — chat kabhi nahi rukega.
-- Safe to run twice.
DO $$
DECLARE
  c record;
BEGIN
  FOR c IN
    SELECT conname FROM pg_constraint
    WHERE conrelid = 'public.wallet_transactions'::regclass
      AND contype = 'c'
      AND pg_get_constraintdef(oid) LIKE '%kind%'
  LOOP
    EXECUTE format('ALTER TABLE public.wallet_transactions DROP CONSTRAINT %I', c.conname);
  END LOOP;
END $$;
ALTER TABLE public.wallet_transactions
  ADD CONSTRAINT wallet_transactions_kind_check
  CHECK (kind IN ('chat', 'kundli', 'matching', 'palmistry', 'face-reading'));
