import { useState } from 'react';
import { X, Minus, Plus, Trash2, ShoppingBag, ArrowLeft, MessageCircle, ShieldAlert } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { BRAND_INFO, formatNaira } from '../data/catalog.js';
import ResilientImage from './ResilientImage.jsx';

export default function CartDrawer({
  isOpen,
  onClose,
  cart,
  onUpdateQty,
  onRemoveItem,
  onNavigateShop,
}) {
  const [step, setStep] = useState('bag'); // 'bag' | 'checkout'
  const [deliveryMethod, setDeliveryMethod] = useState('lagos');
  const [customer, setCustomer] = useState({
    name: '',
    phone: '',
    address: '',
  });
  const [checkoutError, setCheckoutError] = useState('');

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const deliveryFee =
    cart.length === 0 ? 0 : deliveryMethod === 'pickup' ? 0 : deliveryMethod === 'lagos' ? 3500 : 6000;
  const total = subtotal + deliveryFee;

  const buildWhatsAppOrderLink = () => {
    const lines = cart.map(
      (item) =>
        `• ${item.name} (${item.variantLabel}) x${item.quantity} — ${formatNaira(
          item.price * item.quantity
        )}`
    );
    const deliveryLabel =
      deliveryMethod === 'pickup'
        ? 'Store Pickup (Ekiti Plaza, Shop A13, Trade Fair Complex)'
        : deliveryMethod === 'lagos'
        ? 'Lagos Courier Dispatch'
        : 'Nationwide Courier';

    const message = [
      'Hello ARTOC Nigeria Limited, I would like to place an order:',
      '',
      ...lines,
      '',
      `Subtotal: ${formatNaira(subtotal)}`,
      `Delivery (${deliveryLabel}): ${deliveryFee === 0 ? 'Free Pickup' : formatNaira(deliveryFee)}`,
      `Estimated Total: ${formatNaira(total)}`,
      '',
      `Name: ${customer.name || 'Not provided'}`,
      `Phone: ${customer.phone || 'Not provided'}`,
      deliveryMethod !== 'pickup' ? `Address: ${customer.address || 'Not provided'}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    return `${BRAND_INFO.whatsappUrl}?text=${encodeURIComponent(message)}`;
  };

  const handleContinueWhatsAppCheckout = (e) => {
    if (!customer.name.trim() || !customer.phone.trim()) {
      e.preventDefault();
      setCheckoutError('Please enter your full name and phone number before proceeding.');
      return;
    }
    if (deliveryMethod !== 'pickup' && !customer.address.trim()) {
      e.preventDefault();
      setCheckoutError('Please enter your delivery address.');
      return;
    }
    setCheckoutError('');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-50 bg-black/45 backdrop-blur-xs flex justify-end"
          onClick={onClose}
        >
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 330, damping: 34 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md h-full bg-[#F7F5F0] text-[#242424] flex flex-col shadow-2xl"
          >
            {/* Header */}
            <div className="px-6 py-5 bg-white border-b border-black/[0.08] flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                {step === 'checkout' && (
                  <button
                    type="button"
                    onClick={() => {
                      setStep('bag');
                      setCheckoutError('');
                    }}
                    aria-label="Back to shopping bag"
                    className="w-8 h-8 -ml-1 rounded-md hover:bg-black/5 flex items-center justify-center"
                  >
                    <ArrowLeft className="w-4 h-4" />
                  </button>
                )}
                <h2 className="font-serif-brand text-2xl tracking-wide">
                  {step === 'bag' ? 'Your Shopping Bag' : 'Checkout Preparation'}
                </h2>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close shopping bag"
                className="w-9 h-9 rounded-md hover:bg-black/5 flex items-center justify-center"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-6 py-5">
              {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12">
                  <div className="w-14 h-14 rounded-full bg-white flex items-center justify-center mb-4 border border-black/[0.06]">
                    <ShoppingBag className="w-6 h-6 text-[#606D5E]" strokeWidth={1.5} />
                  </div>
                  <p className="font-serif-brand text-2xl text-[#242424]">Your bag is empty</p>
                  <p className="mt-2 text-[13.5px] text-[#242424]/65 max-w-xs">
                    Explore our curated serums, whipped creams, and everyday skincare essentials.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onNavigateShop();
                    }}
                    className="mt-6 bg-[#242424] text-white text-[12px] uppercase tracking-[0.12em] px-6 py-3 rounded-[4px]"
                  >
                    Browse Catalogue
                  </button>
                </div>
              ) : step === 'bag' ? (
                <div className="space-y-4">
                  {cart.map((item) => (
                    <div
                      key={item.key}
                      className="bg-white rounded-[6px] p-3.5 flex gap-3.5 border border-black/[0.05]"
                    >
                      <div className="w-20 h-20 rounded-[4px] overflow-hidden bg-[#EFECE5] shrink-0">
                        <ResilientImage
                          src={item.image}
                          alt={item.name}
                          className="w-full h-full object-cover"
                        />
                      </div>

                      <div className="flex-1 min-w-0 flex flex-col justify-between">
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <p className="text-[13px] font-medium text-[#242424] truncate">
                              {item.name}
                            </p>
                            <p className="text-[11.5px] text-[#242424]/60 mt-0.5">
                              {item.variantLabel}
                            </p>
                          </div>
                          <button
                            type="button"
                            aria-label={`Remove ${item.name}`}
                            onClick={() => onRemoveItem(item.key)}
                            className="text-[#242424]/40 hover:text-red-700 transition-colors p-1"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <div className="mt-3 flex items-center justify-between">
                          <div className="inline-flex items-center border border-black/10 rounded-[4px] bg-[#F7F5F0]">
                            <button
                              type="button"
                              aria-label="Decrease item quantity"
                              onClick={() => onUpdateQty(item.key, item.quantity - 1)}
                              className="w-7 h-7 flex items-center justify-center hover:bg-black/5"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="w-7 text-center text-[12px] font-medium tabular-nums">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              aria-label="Increase item quantity"
                              onClick={() => onUpdateQty(item.key, item.quantity + 1)}
                              className="w-7 h-7 flex items-center justify-center hover:bg-black/5"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>

                          <span className="text-[13px] font-medium text-[#242424] tabular-nums">
                            {formatNaira(item.price * item.quantity)}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="space-y-5">
                  <div className="bg-white rounded-[6px] p-4 border border-black/[0.06] space-y-3">
                    <p className="text-[11px] uppercase tracking-[0.14em] text-[#606D5E] font-medium">
                      DELIVERY OR LAGOS PICKUP
                    </p>
                    {[
                      { id: 'lagos', label: 'Lagos Courier Dispatch', fee: '₦3,500' },
                      {
                        id: 'pickup',
                        label: 'Pickup at Ekiti Plaza, Shop A13',
                        fee: 'Complimentary',
                      },
                      { id: 'nationwide', label: 'Nationwide Delivery', fee: '₦6,000' },
                    ].map((opt) => (
                      <label
                        key={opt.id}
                        className={`flex items-center justify-between p-3 rounded-[4px] border cursor-pointer text-[13px] transition-colors ${
                          deliveryMethod === opt.id
                            ? 'border-[#242424] bg-[#F7F5F0]'
                            : 'border-black/10 hover:border-black/25'
                        }`}
                      >
                        <span className="flex items-center gap-2.5">
                          <input
                            type="radio"
                            name="deliveryMethod"
                            checked={deliveryMethod === opt.id}
                            onChange={() => setDeliveryMethod(opt.id)}
                            className="accent-[#242424]"
                          />
                          <span>{opt.label}</span>
                        </span>
                        <span className="font-medium tabular-nums text-[#606D5E]">{opt.fee}</span>
                      </label>
                    ))}
                  </div>

                  <div className="bg-white rounded-[6px] p-4 border border-black/[0.06] space-y-3.5">
                    <p className="text-[11px] uppercase tracking-[0.14em] text-[#606D5E] font-medium">
                      RECIPIENT DETAILS
                    </p>
                    <div>
                      <label htmlFor="checkout-name" className="block text-[12px] mb-1">
                        Full Name
                      </label>
                      <input
                        id="checkout-name"
                        type="text"
                        value={customer.name}
                        onChange={(e) => setCustomer({ ...customer, name: e.target.value })}
                        placeholder="Recipient full name"
                        className="w-full bg-[#F7F5F0] border border-black/10 rounded-[4px] px-3 py-2 text-[13px] focus:outline-none focus:border-[#242424]"
                      />
                    </div>
                    <div>
                      <label htmlFor="checkout-phone" className="block text-[12px] mb-1">
                        Phone / WhatsApp Number
                      </label>
                      <input
                        id="checkout-phone"
                        type="tel"
                        value={customer.phone}
                        onChange={(e) => setCustomer({ ...customer, phone: e.target.value })}
                        placeholder="+234 800 000 0000"
                        className="w-full bg-[#F7F5F0] border border-black/10 rounded-[4px] px-3 py-2 text-[13px] focus:outline-none focus:border-[#242424]"
                      />
                    </div>
                    {deliveryMethod !== 'pickup' && (
                      <div>
                        <label htmlFor="checkout-address" className="block text-[12px] mb-1">
                          Delivery Address
                        </label>
                        <textarea
                          id="checkout-address"
                          rows={2}
                          value={customer.address}
                          onChange={(e) => setCustomer({ ...customer, address: e.target.value })}
                          placeholder="Street, area, and state"
                          className="w-full bg-[#F7F5F0] border border-black/10 rounded-[4px] px-3 py-2 text-[13px] focus:outline-none focus:border-[#242424]"
                        />
                      </div>
                    )}
                  </div>

                  {/* Honest Gateway Integration Status Note */}
                  <div className="bg-[#E7DDD0]/70 rounded-[6px] p-4 border border-black/[0.06] text-[12.5px] text-[#242424]/85 flex items-start gap-2.5">
                    <ShieldAlert className="w-4 h-4 text-[#606D5E] mt-0.5 shrink-0" />
                    <p className="leading-relaxed">
                      Online card gateway (Paystack / Flutterwave) integration is ready to connect.
                      Until activated, confirm availability and arrange payment securely with our
                      Lagos concierge via WhatsApp.
                    </p>
                  </div>

                  {checkoutError && (
                    <p className="text-[12.5px] text-red-700 font-medium">{checkoutError}</p>
                  )}
                </div>
              )}
            </div>

            {/* Footer Totals & CTA */}
            {cart.length > 0 && (
              <div className="bg-white border-t border-black/[0.08] px-6 py-5 space-y-4">
                <div className="space-y-1.5 text-[13.5px]">
                  <div className="flex items-center justify-between text-[#242424]/70">
                    <span>Subtotal</span>
                    <span className="tabular-nums">{formatNaira(subtotal)}</span>
                  </div>
                  {step === 'checkout' && (
                    <div className="flex items-center justify-between text-[#242424]/70">
                      <span>Delivery</span>
                      <span className="tabular-nums">
                        {deliveryFee === 0 ? 'Free' : formatNaira(deliveryFee)}
                      </span>
                    </div>
                  )}
                  <div className="flex items-center justify-between text-[16px] font-medium text-[#242424] pt-2 border-t border-black/[0.06]">
                    <span>{step === 'bag' ? 'Estimated Subtotal' : 'Total (NGN)'}</span>
                    <span className="tabular-nums">
                      {formatNaira(step === 'bag' ? subtotal : total)}
                    </span>
                  </div>
                </div>

                {step === 'bag' ? (
                  <button
                    type="button"
                    onClick={() => setStep('checkout')}
                    className="w-full bg-[#242424] hover:bg-[#141414] text-white text-[12px] uppercase tracking-[0.14em] font-medium py-3.5 rounded-[4px] transition-colors"
                  >
                    Proceed to Checkout
                  </button>
                ) : (
                  <a
                    href={buildWhatsAppOrderLink()}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={handleContinueWhatsAppCheckout}
                    className="w-full inline-flex items-center justify-center gap-2 bg-[#242424] hover:bg-[#606D5E] text-white text-[12px] uppercase tracking-[0.14em] font-medium py-3.5 rounded-[4px] transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Confirm Order via WhatsApp</span>
                  </a>
                )}
              </div>
            )}
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
