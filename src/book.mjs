export function summarizeBook(book) {
  const bids = [...book.bids].sort((a, b) => b.price - a.price);
  const asks = [...book.asks].sort((a, b) => a.price - b.price);

  const bestBid = bids[0]?.price ?? null;
  const bestAsk = asks[0]?.price ?? null;

  return {
    bids,
    asks,
    bestBid,
    bestAsk,
    spread: bestBid === null || bestAsk === null
      ? null
      : Number((bestAsk - bestBid).toFixed(2)),
  };
}
