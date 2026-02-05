import React, { useState } from 'react';
import { X, ShoppingBag, Minus, Plus, Trash2, ArrowRight, CheckCircle, Phone, User, MapPin } from 'lucide-react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Textarea } from '../ui/textarea';
import { Label } from '../ui/label';
import { Sheet, SheetContent, SheetHeader, SheetTitle } from '../ui/sheet';
import { toast } from '../../hooks/use-toast';

const OrderDrawer = ({ isOpen, onClose, cartItems, onUpdateQuantity, onRemoveItem, onClearCart, goldPrice }) => {
  const [step, setStep] = useState(1); // 1: Cart, 2: Details, 3: Confirmation
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [orderNumber, setOrderNumber] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    address: '',
    notes: '',
  });

  const formatPrice = (price) => {
    return price?.toLocaleString('en-US', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }) || '0.00';
  };

  const subtotal = cartItems.reduce((sum, item) => sum + (item.priceUSD * item.quantity), 0);
  const subtotalBHD = cartItems.reduce((sum, item) => sum + (item.priceBHD * item.quantity), 0);
  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const handleChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmitOrder = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const response = await fetch(`${process.env.REACT_APP_BACKEND_URL}/api/orders`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          customer: formData,
          items: cartItems.map(item => ({
            productId: item.id,
            name: item.name,
            weight: item.weight,
            purity: item.purity,
            quantity: item.quantity,
            priceUSD: item.priceUSD,
            priceBHD: item.priceBHD,
          })),
          totalUSD: subtotal,
          totalBHD: subtotalBHD,
          goldPriceAtOrder: goldPrice,
        }),
      });

      const data = await response.json();
      
      if (response.ok) {
        setOrderNumber(data.orderNumber);
        setStep(3);
        onClearCart();
        toast({
          title: 'Order Placed Successfully!',
          description: `Your order #${data.orderNumber} has been received.`,
        });
      } else {
        throw new Error(data.message || 'Failed to place order');
      }
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to place order. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetAndClose = () => {
    setStep(1);
    setFormData({ name: '', phone: '', email: '', address: '', notes: '' });
    setOrderNumber('');
    onClose();
  };

  return (
    <Sheet open={isOpen} onOpenChange={resetAndClose}>
      <SheetContent side="right" className="bg-[#030303] border-l border-yellow-500/20 w-full sm:max-w-[500px] p-0 overflow-hidden">
        <div className="h-full flex flex-col">
          {/* Header */}
          <div className="gold-shimmer p-6">
            <SheetHeader>
              <SheetTitle className="text-black font-['Playfair_Display'] text-2xl flex items-center gap-3">
                <ShoppingBag className="w-6 h-6" />
                {step === 1 && 'Your Cart'}
                {step === 2 && 'Order Details'}
                {step === 3 && 'Order Confirmed'}
              </SheetTitle>
            </SheetHeader>
          </div>

          {/* Content */}
          <div className="flex-1 overflow-y-auto p-6">
            {/* Step 1: Cart Items */}
            {step === 1 && (
              <>
                {cartItems.length === 0 ? (
                  <div className="text-center py-16">
                    <ShoppingBag className="w-20 h-20 text-yellow-500/20 mx-auto mb-4" />
                    <p className="text-gray-500">Your cart is empty</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {cartItems.map((item) => (
                      <div key={item.id} className="premium-card rounded-xl p-4 flex gap-4 animate-fade-in-scale">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-20 h-20 object-cover rounded-lg"
                        />
                        <div className="flex-1">
                          <p className="text-yellow-500/60 text-xs">{item.weight} | {item.purity}</p>
                          <h4 className="text-white font-medium text-sm">{item.name}</h4>
                          <p className="gold-text font-bold mt-1">${formatPrice(item.priceUSD)}</p>
                          
                          <div className="flex items-center justify-between mt-2">
                            <div className="flex items-center gap-2 bg-black/50 rounded-full px-2 py-1 border border-yellow-500/20">
                              <button
                                onClick={() => onUpdateQuantity(item.id, -1)}
                                className="w-6 h-6 rounded-full flex items-center justify-center text-yellow-500 hover:bg-yellow-500/20"
                              >
                                <Minus className="w-3 h-3" />
                              </button>
                              <span className="text-white text-sm w-6 text-center">{item.quantity}</span>
                              <button
                                onClick={() => onUpdateQuantity(item.id, 1)}
                                className="w-6 h-6 rounded-full flex items-center justify-center text-yellow-500 hover:bg-yellow-500/20"
                              >
                                <Plus className="w-3 h-3" />
                              </button>
                            </div>
                            <button
                              onClick={() => onRemoveItem(item.id)}
                              className="text-gray-500 hover:text-red-500 transition-colors"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </>
            )}

            {/* Step 2: Customer Details */}
            {step === 2 && (
              <form onSubmit={handleSubmitOrder} className="space-y-5 animate-slide-in">
                <div className="space-y-2">
                  <Label className="text-gray-400 flex items-center gap-2">
                    <User className="w-4 h-4 text-yellow-500" /> Full Name *
                  </Label>
                  <Input
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your full name"
                    required
                    className="bg-black border-yellow-500/20 text-white focus:border-yellow-500"
                  />
                </div>

                <div className="space-y-2">
                  <Label className="text-gray-400 flex items-center gap-2">
                    <Phone className="w-4 h-4 text-yellow-500" /> Phone Number *
                  </Label>
                  <Input
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+971 50 123 4567"
                    required
                    className="bg-black border-yellow-500/20 text-white focus:border-yellow-500"
                  />
                </div>

                <div className="space-y-2">
                  <Label className="text-gray-400">Email Address</Label>
                  <Input
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="your@email.com"
                    className="bg-black border-yellow-500/20 text-white focus:border-yellow-500"
                  />
                </div>

                <div className="space-y-2">
                  <Label className="text-gray-400 flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-yellow-500" /> Delivery Address
                  </Label>
                  <Textarea
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    placeholder="Your delivery address (optional - can also pickup from store)"
                    rows={3}
                    className="bg-black border-yellow-500/20 text-white focus:border-yellow-500"
                  />
                </div>

                <div className="space-y-2">
                  <Label className="text-gray-400">Additional Notes</Label>
                  <Textarea
                    name="notes"
                    value={formData.notes}
                    onChange={handleChange}
                    placeholder="Any special requests..."
                    rows={2}
                    className="bg-black border-yellow-500/20 text-white focus:border-yellow-500"
                  />
                </div>

                {/* Order Summary */}
                <div className="premium-card rounded-xl p-4 mt-6">
                  <h4 className="text-white font-semibold mb-3">Order Summary</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between text-gray-400">
                      <span>Items ({totalItems})</span>
                      <span className="text-white">${formatPrice(subtotal)}</span>
                    </div>
                    <div className="flex justify-between text-gray-400">
                      <span>Shipping</span>
                      <span className="text-green-500">Free</span>
                    </div>
                    <div className="border-t border-yellow-500/20 pt-2 mt-2">
                      <div className="flex justify-between">
                        <span className="text-white font-semibold">Total</span>
                        <div className="text-right">
                          <p className="gold-text font-bold text-lg">${formatPrice(subtotal)}</p>
                          <p className="text-gray-500 text-xs">B {formatPrice(subtotalBHD)}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </form>
            )}

            {/* Step 3: Confirmation */}
            {step === 3 && (
              <div className="text-center py-8 animate-fade-in-scale">
                <div className="w-24 h-24 rounded-full gold-shimmer mx-auto flex items-center justify-center mb-6">
                  <CheckCircle className="w-12 h-12 text-black" />
                </div>
                <h3 className="text-2xl font-bold text-white font-['Playfair_Display'] mb-2">Thank You!</h3>
                <p className="text-gray-400 mb-4">Your order has been placed successfully.</p>
                <div className="premium-card rounded-xl p-6 mb-6">
                  <p className="text-gray-500 text-sm">Order Number</p>
                  <p className="gold-text text-3xl font-bold font-['Playfair_Display']">{orderNumber}</p>
                </div>
                <p className="text-gray-500 text-sm mb-6">
                  Our team will contact you shortly to confirm your order and arrange payment/delivery.
                </p>
                <div className="premium-card rounded-xl p-4">
                  <p className="text-yellow-500 text-sm">Questions? Call us:</p>
                  <p className="text-white text-lg font-semibold">+971 4 226 4000</p>
                </div>
              </div>
            )}
          </div>

          {/* Footer */}
          {cartItems.length > 0 && step !== 3 && (
            <div className="p-6 border-t border-yellow-500/10 bg-[#030303]">
              {step === 1 && (
                <>
                  <div className="flex justify-between items-center mb-4">
                    <span className="text-gray-400">Total ({totalItems} items)</span>
                    <div className="text-right">
                      <p className="gold-text font-bold text-xl">${formatPrice(subtotal)}</p>
                      <p className="text-gray-500 text-xs">B {formatPrice(subtotalBHD)}</p>
                    </div>
                  </div>
                  <Button
                    onClick={() => setStep(2)}
                    className="gold-button w-full py-6 rounded-full text-lg group"
                  >
                    Proceed to Order
                    <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </>
              )}

              {step === 2 && (
                <div className="flex gap-3">
                  <Button
                    type="button"
                    onClick={() => setStep(1)}
                    className="flex-1 gold-button-outline py-6 rounded-full"
                  >
                    Back
                  </Button>
                  <Button
                    onClick={handleSubmitOrder}
                    disabled={isSubmitting || !formData.name || !formData.phone}
                    className="flex-1 gold-button py-6 rounded-full"
                  >
                    {isSubmitting ? 'Placing Order...' : 'Place Order'}
                  </Button>
                </div>
              )}
            </div>
          )}

          {step === 3 && (
            <div className="p-6 border-t border-yellow-500/10">
              <Button onClick={resetAndClose} className="gold-button w-full py-6 rounded-full">
                Continue Shopping
              </Button>
            </div>
          )}
        </div>
      </SheetContent>
    </Sheet>
  );
};

export default OrderDrawer;
