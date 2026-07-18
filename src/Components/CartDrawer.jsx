import React, { useState } from "react";
import { X, Plus, Minus, Trash2, ShoppingBag, ArrowRight, CheckCircle2 } from "lucide-react";
import { useCart } from "../context/CartContext";
import { foodList } from "../data/foodData";

const CartDrawer = () => {
  const {
    cartItems,
    isCartOpen,
    setIsCartOpen,
    removefromCart,
    addtoCart,
    updateQuantity,
    getSubtotal,
    clearCart,
    promoDiscount,
    setPromoDiscount,
  } = useCart();

  const [promoCode, setPromoCode] = useState("");
  const [promoError, setPromoError] = useState("");
  const [promoSuccess, setPromoSuccess] = useState("");
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [checkoutStep, setCheckoutStep] = useState("cart"); // 'cart' | 'processing' | 'success'

  if (!isCartOpen) return null;

  // Filter items in the cart
  const cartProducts = foodList
    .map((product) => ({
      ...product,
      quantity: cartItems[product.id] || 0,
    }))
    .filter((product) => product.quantity > 0);

  const subtotal = getSubtotal();
  const discountAmount = subtotal * promoDiscount;
  const deliveryFee = subtotal > 0 ? (subtotal > 50 ? 0 : 3.99) : 0; // Free delivery over $50
  const finalTotal = subtotal - discountAmount + deliveryFee;

  const handleApplyPromo = (e) => {
    e.preventDefault();
    const code = promoCode.trim().toUpperCase();
    if (code === "ZWI10") {
      setPromoDiscount(0.1);
      setPromoSuccess("10% discount applied!");
      setPromoError("");
    } else if (code === "ZWI20") {
      setPromoDiscount(0.2);
      setPromoSuccess("20% discount applied!");
      setPromoError("");
    } else {
      setPromoError("Invalid promo code. Try ZWI10 or ZWI20.");
      setPromoSuccess("");
    }
  };

  const handleCheckout = () => {
    setIsCheckingOut(true);
    setCheckoutStep("processing");

    // Simulate ordering validation
    setTimeout(() => {
      setCheckoutStep("success");
      setIsCheckingOut(false);
    }, 2000);
  };

  const closeAndReset = () => {
    clearCart();
    setCheckoutStep("cart");
    setIsCartOpen(false);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity duration-300"
        onClick={() => checkoutStep !== "processing" && setIsCartOpen(false)}
      />

      <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md transform transition-all duration-300">
          <div className="h-full flex flex-col bg-white shadow-2xl overflow-y-scroll">
            
            {/* Header */}
            <div className="px-6 py-5 border-b border-gray-100 flex items-center justify-between">
              <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                <ShoppingBag className="text-red-500 h-5 w-5" />
                Shopping Cart
              </h2>
              {checkoutStep !== "processing" && (
                <button
                  onClick={() => setIsCartOpen(false)}
                  className="rounded-lg p-2 text-gray-500 hover:bg-gray-100 hover:text-gray-900 transition-colors"
                >
                  <X className="h-5 w-5" />
                </button>
              )}
            </div>

            {/* PROCESSING STEP */}
            {checkoutStep === "processing" && (
              <div className="flex-1 flex flex-col items-center justify-center p-6 text-center space-y-4">
                <div className="relative w-16 h-16">
                  <div className="absolute inset-0 border-4 border-red-100 rounded-full"></div>
                  <div className="absolute inset-0 border-4 border-red-600 rounded-full border-t-transparent animate-spin"></div>
                </div>
                <h3 className="text-lg font-bold text-gray-950">Securing Your Order</h3>
                <p className="text-gray-500 text-sm max-w-xs">
                  We are processing your delivery request and preparing local kitchen routes...
                </p>
              </div>
            )}

            {/* SUCCESS STEP */}
            {checkoutStep === "success" && (
              <div className="flex-1 flex flex-col items-center justify-center p-6 text-center space-y-6">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center text-green-600 shadow-md">
                  <CheckCircle2 className="h-10 w-10 animate-bounce" />
                </div>
                <div className="space-y-2">
                  <h3 className="text-2xl font-bold text-gray-950">Bon Appetit!</h3>
                  <p className="text-gray-600 text-sm max-w-xs mx-auto">
                    Your order has been received and sent to the kitchens. A hot meal is heading your way!
                  </p>
                </div>
                <div className="bg-gray-50 rounded-2xl p-4 w-full text-xs text-left text-gray-600 space-y-1 max-w-xs">
                  <p className="font-semibold text-gray-800 text-center mb-2">Mock Order Receipt</p>
                  <p>Order ID: ZW-{Math.floor(Math.random() * 90000) + 10000}</p>
                  <p>Delivery in: 25 - 35 mins</p>
                  <p>Delivery address: Saved primary</p>
                  <p className="font-bold text-red-600 text-sm pt-2 text-center">Total Paid: ${finalTotal.toFixed(2)}</p>
                </div>
                <button
                  onClick={closeAndReset}
                  className="w-full max-w-xs py-3.5 bg-red-600 text-white rounded-xl font-bold hover:bg-red-700 tracking-wider shadow-lg shadow-red-100 transition-all hover:scale-105 active:scale-95"
                >
                  Continue Browsing
                </button>
              </div>
            )}

            {/* DEFAULT CART VIEW */}
            {checkoutStep === "cart" && (
              <>
                {/* Cart Items List */}
                <div className="flex-1 py-6 overflow-y-auto px-6 space-y-4">
                  {cartProducts.length === 0 ? (
                    <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
                      <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mb-2">
                        <ShoppingBag className="h-10 w-10 text-gray-300" />
                      </div>
                      <h3 className="font-bold text-gray-900 text-lg">Your cart is empty</h3>
                      <p className="text-gray-500 text-sm max-w-xs">
                        Looks like you haven't added anything to your cart yet. Head back to the menu and check out our tasty deals!
                      </p>
                      <button
                        onClick={() => setIsCartOpen(false)}
                        className="px-6 py-2.5 bg-red-600 text-white font-bold rounded-lg text-sm hover:bg-red-700 transition-colors shadow-md shadow-red-100"
                      >
                        Start Ordering
                      </button>
                    </div>
                  ) : (
                    cartProducts.map((item) => (
                      <div
                        key={item.id}
                        className="flex items-center gap-4 bg-gray-50/50 p-3 rounded-xl border border-gray-100 hover:border-gray-200 transition-all hover:shadow-sm"
                      >
                        <img
                          src={item.image}
                          alt={item.name}
                          className="h-16 w-16 rounded-lg object-cover bg-gray-100 flex-shrink-0"
                        />
                        <div className="flex-1 min-w-0">
                          <h4 className="font-semibold text-sm text-gray-950 truncate">
                            {item.name}
                          </h4>
                          <p className="text-xs text-gray-400 font-medium mb-1.5">
                            Category: {item.category}
                          </p>
                          <div className="flex items-center gap-2">
                            <span className="text-sm font-bold text-red-600">
                              ${(item.price * item.quantity).toFixed(2)}
                            </span>
                            <span className="text-xs text-gray-400 font-normal">
                              (${item.price} each)
                            </span>
                          </div>
                        </div>

                        {/* Controls */}
                        <div className="flex flex-col items-end justify-between self-stretch gap-1">
                          <button
                            onClick={() => updateQuantity(item.id, -item.quantity)}
                            className="text-gray-400 hover:text-red-600 p-1 transition-colors"
                            aria-label="Remove item"
                          >
                            <Trash2 className="h-4.5 w-4.5" />
                          </button>
                          
                          <div className="flex items-center bg-white border border-gray-200 rounded-lg p-0.5 shadow-sm">
                            <button
                              onClick={() => updateQuantity(item.id, -1)}
                              className="p-1 hover:bg-gray-50 text-gray-600 rounded-md transition-colors"
                            >
                              <Minus className="h-3 w-3" />
                            </button>
                            <span className="px-2 text-xs font-semibold text-gray-700 min-w-4 text-center">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => addtoCart(item.id)}
                              className="p-1 hover:bg-gray-50 text-gray-600 rounded-md transition-colors"
                            >
                              <Plus className="h-3 w-3" />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                </div>

                {/* Footer Section (Totals and Checkout) */}
                {cartProducts.length > 0 && (
                  <div className="border-t border-gray-100 bg-white px-6 py-6 space-y-6">
                    {/* Promo Code Form */}
                    <form onSubmit={handleApplyPromo} className="flex gap-2">
                      <input
                        type="text"
                        placeholder="Promo Code (ZWI10, ZWI20)"
                        value={promoCode}
                        onChange={(e) => setPromoCode(e.target.value)}
                        className="flex-1 bg-gray-50 rounded-xl px-4 py-2 text-sm border border-gray-100 focus:border-red-400 focus:bg-white outline-none transition-all placeholder-gray-400 uppercase font-semibold text-gray-700"
                      />
                      <button
                        type="submit"
                        className="bg-gray-950 text-white px-5 py-2.5 rounded-xl text-sm font-bold hover:bg-gray-900 transition-colors"
                      >
                        Apply
                      </button>
                    </form>
                    {promoError && <p className="text-red-500 text-xs font-semibold">{promoError}</p>}
                    {promoSuccess && <p className="text-green-600 text-xs font-semibold">{promoSuccess}</p>}

                    {/* Breakdown */}
                    <div className="space-y-2.5">
                      <div className="flex justify-between text-sm text-gray-500">
                        <span>Subtotal</span>
                        <span className="font-semibold text-gray-800">${subtotal.toFixed(2)}</span>
                      </div>
                      
                      {promoDiscount > 0 && (
                        <div className="flex justify-between text-sm text-green-600">
                          <span>Discount ({(promoDiscount * 100).toFixed(0)}%)</span>
                          <span>-${discountAmount.toFixed(2)}</span>
                        </div>
                      )}
                      
                      <div className="flex justify-between text-sm text-gray-500">
                        <span>Delivery Fee</span>
                        <span className="font-semibold text-gray-800">
                          {deliveryFee === 0 ? "FREE" : `$${deliveryFee.toFixed(2)}`}
                        </span>
                      </div>
                      {subtotal < 50 && (
                        <p className="text-right text-[10px] text-gray-400">
                          Add ${(50 - subtotal).toFixed(2)} more for FREE Delivery!
                        </p>
                      )}
                      
                      <div className="border-t border-gray-100 pt-3 flex justify-between">
                        <span className="text-base font-bold text-gray-900">Total Amount</span>
                        <span className="text-lg font-extrabold text-red-600">
                          ${finalTotal.toFixed(2)}
                        </span>
                      </div>
                    </div>

                    {/* Checkout Button */}
                    <button
                      onClick={handleCheckout}
                      className="w-full py-4.5 bg-red-600 hover:bg-red-700 text-white rounded-xl font-bold flex items-center justify-center gap-2 tracking-wide shadow-lg shadow-red-100 hover:shadow-red-200 transition-all hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
                    >
                      Proceed to Checkout
                      <ArrowRight className="h-5 w-5" />
                    </button>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartDrawer;
