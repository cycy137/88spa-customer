// src/components/GiftCards.jsx
import React from 'react';

// Clover digital gift card order page for 88 Head Spa and Massage.
// Amount is custom on that page; the card is emailed to the recipient
// and can be used for any service in the shop.
const GIFT_CARD_URL =
  'https://www.clover.com/online-ordering/88-head-spa-and-massage-redmond/giftcard';

export default function GiftCards() {
  return (
    <section id="gift-cards" className="py-24 bg-spa-lightBg text-spa-textDark border-t border-spa-accent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-xs sm:text-sm font-medium tracking-[0.2em] text-spa-gold uppercase mb-3">
            Gift Cards
          </p>
          <h2 className="text-3xl sm:text-5xl font-serif font-light tracking-tight mb-4">
            Give the Gift of Relaxation
          </h2>
          <p className="text-spa-textMuted/70 font-light text-sm tracking-wide leading-relaxed mb-10">
            A gift card for head spa, body massage, foot massage or a facial
            makes an easy gift for anyone who could use a break. Choose any
            amount, add a personal message, and it is delivered straight to
            their email — ready to use on any service in our Redmond shop.
          </p>
          <a
            href={GIFT_CARD_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-spa-brand hover:bg-spa-brand/90 text-white font-medium px-8 py-3.5 rounded-full text-sm tracking-wide transition-all duration-300 shadow-sm"
          >
            Buy a Gift Card
          </a>
          <p className="text-xs text-spa-textMuted/50 font-light tracking-wide mt-6">
            Buying for yourself works too — keep it for your next visit.
          </p>
        </div>
      </div>
    </section>
  );
}
