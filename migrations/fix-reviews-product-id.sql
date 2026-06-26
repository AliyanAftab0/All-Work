-- Fix reviews table to accept service IDs (non-UUID strings)
-- Change product_id from UUID to TEXT to support both products and services

ALTER TABLE reviews
ALTER COLUMN product_id TYPE TEXT USING product_id::TEXT;
