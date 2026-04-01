import React, { useState, useMemo } from 'react'
import {
  NavBar,
  Grid,
  Card,
  Badge,
  Button,
  Toast,
  Dialog,
  List,
  Stepper,
  Tag,
  SearchBar,
  Tabs,
  SwipeAction,
  Empty,
  Result,
  Divider,
  Space,
  Popup,
  Radio,
  SafeArea,
} from 'antd-mobile'
import {
  ShopbagOutline,
  DeleteOutline,
  SearchOutline,
} from 'antd-mobile-icons'
import { products, categories, paymentMethods, formatPrice, generateReceiptNo } from './data/products'
import './App.css'

function App() {
  const [cart, setCart] = useState([])
  const [searchText, setSearchText] = useState('')
  const [activeCategory, setActiveCategory] = useState('all')
  const [cartVisible, setCartVisible] = useState(false)
  const [paymentVisible, setPaymentVisible] = useState(false)
  const [selectedPayment, setSelectedPayment] = useState('cash')
  const [saleComplete, setSaleComplete] = useState(false)
  const [receiptNo, setReceiptNo] = useState('')

  // Filter products by search and category
  const filteredProducts = useMemo(() => {
    return products.filter(product => {
      const matchSearch = product.name.toLowerCase().includes(searchText.toLowerCase())
      const matchCategory = activeCategory === 'all' || product.category === activeCategory
      return matchSearch && matchCategory
    })
  }, [searchText, activeCategory])

  // Calculate cart totals
  const cartTotal = useMemo(() => {
    return cart.reduce((sum, item) => sum + (item.price * item.quantity), 0)
  }, [cart])

  const cartItemCount = useMemo(() => {
    return cart.reduce((sum, item) => sum + item.quantity, 0)
  }, [cart])

  // Add to cart
  const addToCart = (product) => {
    const existingItem = cart.find(item => item.id === product.id)
    
    if (existingItem) {
      if (existingItem.quantity >= product.stock) {
        Toast.show({ content: 'Stock မလုံလောက်ပါ', icon: 'fail' })
        return
      }
      setCart(cart.map(item =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ))
    } else {
      setCart([...cart, { ...product, quantity: 1 }])
    }
    
    Toast.show({ content: `${product.name} ထည့်ပြီး`, icon: 'success', duration: 800 })
  }

  // Update cart item quantity
  const updateCartQuantity = (productId, quantity) => {
    if (quantity <= 0) {
      removeFromCart(productId)
      return
    }
    
    const product = products.find(p => p.id === productId)
    if (quantity > product.stock) {
      Toast.show({ content: 'Stock မလုံလောက်ပါ', icon: 'fail' })
      return
    }
    
    setCart(cart.map(item =>
      item.id === productId
        ? { ...item, quantity }
        : item
    ))
  }

  // Remove from cart
  const removeFromCart = (productId) => {
    setCart(cart.filter(item => item.id !== productId))
  }

  // Clear cart
  const clearCart = () => {
    Dialog.confirm({
      title: 'အတည်ပြုပါ',
      content: 'စျေးခြင်းအားလုံး ဖျက်မှာ သေချာပါသလား?',
      confirmText: 'ဖျက်မည်',
      cancelText: 'မလုပ်တော့ပါ',
      onConfirm: () => {
        setCart([])
        setCartVisible(false)
        Toast.show({ content: 'ဖျက်ပြီးပါပြီ', icon: 'success' })
      }
    })
  }

  // Process payment
  const processPayment = () => {
    if (cart.length === 0) {
      Toast.show({ content: 'စျေးခြင်းထဲတွင် ပစ္စည်းမရှိပါ', icon: 'fail' })
      return
    }
    setPaymentVisible(true)
  }

  // Complete sale
  const completeSale = () => {
    const newReceiptNo = generateReceiptNo()
    setReceiptNo(newReceiptNo)
    setPaymentVisible(false)
    setCartVisible(false)
    setSaleComplete(true)
    
    // In real app, save to database here
    console.log('Sale completed:', {
      receiptNo: newReceiptNo,
      items: cart,
      total: cartTotal,
      paymentMethod: selectedPayment,
      timestamp: new Date().toISOString()
    })
  }

  // New sale after completion
  const startNewSale = () => {
    setCart([])
    setSaleComplete(false)
    setReceiptNo('')
    setSelectedPayment('cash')
  }

  // Sale complete screen
  if (saleComplete) {
    return (
      <div className="app-container">
        <Result
          status="success"
          title="အရောင်းပြီးဆုံးပါပြီ"
          description={
            <div>
              <p>Receipt No: <strong>{receiptNo}</strong></p>
              <p>စုစုပေါင်း: <strong>{formatPrice(cartTotal)}</strong></p>
              <p>ငွေပေးချေနည်း: <strong>{paymentMethods.find(p => p.id === selectedPayment)?.name}</strong></p>
            </div>
          }
        />
        <div style={{ padding: '20px' }}>
          <Button block color="primary" size="large" onClick={startNewSale}>
            အရောင်းအသစ် စတင်မည်
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="app-container">
      {/* Header */}
      <NavBar
        className="nav-bar"
        backIcon={null}
        right={
          <Badge content={cartItemCount || null}>
            <Button
              fill="none"
              onClick={() => setCartVisible(true)}
              style={{ padding: 0 }}
            >
              <ShopbagOutline fontSize={24} />
            </Button>
          </Badge>
        }
      >
        <span className="app-title">📱 Mobile POS</span>
      </NavBar>

      {/* Search Bar */}
      <div className="search-section">
        <SearchBar
          placeholder="ပစ္စည်းရှာရန်..."
          value={searchText}
          onChange={setSearchText}
          style={{ '--background': '#ffffff' }}
        />
      </div>

      {/* Category Tabs */}
      <div className="category-tabs">
        <Tabs
          activeKey={activeCategory}
          onChange={setActiveCategory}
          style={{ '--title-font-size': '14px' }}
        >
          {categories.map(cat => (
            <Tabs.Tab key={cat.id} title={`${cat.icon} ${cat.name}`} />
          ))}
        </Tabs>
      </div>

      {/* Products Grid */}
      <div className="products-section">
        {filteredProducts.length === 0 ? (
          <Empty description="ပစ္စည်းမတွေ့ပါ" />
        ) : (
          <Grid columns={2} gap={12}>
            {filteredProducts.map(product => (
              <Grid.Item key={product.id}>
                <Card
                  className="product-card"
                  onClick={() => addToCart(product)}
                >
                  <div className="product-image">{product.image}</div>
                  <div className="product-info">
                    <div className="product-name">{product.name}</div>
                    <div className="product-price">{formatPrice(product.price)}</div>
                    <Tag color={product.stock > 10 ? 'success' : 'warning'} fill="outline">
                      Stock: {product.stock}
                    </Tag>
                  </div>
                </Card>
              </Grid.Item>
            ))}
          </Grid>
        )}
      </div>

      {/* Bottom Cart Summary */}
      {cart.length > 0 && !cartVisible && (
        <div className="cart-summary" onClick={() => setCartVisible(true)}>
          <div className="cart-summary-left">
            <Badge content={cartItemCount}>
              <ShopbagOutline fontSize={24} color="#fff" />
            </Badge>
            <span style={{ marginLeft: 12 }}>စျေးခြင်း</span>
          </div>
          <div className="cart-summary-right">
            <span className="cart-total">{formatPrice(cartTotal)}</span>
          </div>
        </div>
      )}

      {/* Cart Popup */}
      <Popup
        visible={cartVisible}
        onMaskClick={() => setCartVisible(false)}
        position="bottom"
        bodyStyle={{ height: '70vh', borderTopLeftRadius: 16, borderTopRightRadius: 16 }}
      >
        <div className="cart-popup">
          <div className="cart-header">
            <h3>🛒 စျေးခြင်း ({cartItemCount})</h3>
            {cart.length > 0 && (
              <Button fill="none" color="danger" onClick={clearCart}>
                <DeleteOutline /> အားလုံးဖျက်
              </Button>
            )}
          </div>
          
          <div className="cart-items">
            {cart.length === 0 ? (
              <Empty description="စျေးခြင်းထဲတွင် ပစ္စည်းမရှိပါ" />
            ) : (
              <List>
                {cart.map(item => (
                  <SwipeAction
                    key={item.id}
                    rightActions={[
                      {
                        key: 'delete',
                        text: 'ဖျက်',
                        color: 'danger',
                        onClick: () => removeFromCart(item.id)
                      }
                    ]}
                  >
                    <List.Item
                      prefix={<span className="cart-item-image">{item.image}</span>}
                      description={formatPrice(item.price)}
                      extra={
                        <Stepper
                          value={item.quantity}
                          onChange={(val) => updateCartQuantity(item.id, val)}
                          min={0}
                          max={item.stock}
                        />
                      }
                    >
                      {item.name}
                    </List.Item>
                  </SwipeAction>
                ))}
              </List>
            )}
          </div>

          {cart.length > 0 && (
            <div className="cart-footer">
              <Divider />
              <div className="cart-total-row">
                <span>စုစုပေါင်း:</span>
                <span className="total-amount">{formatPrice(cartTotal)}</span>
              </div>
              <Space direction="vertical" block>
                <Button block color="primary" size="large" onClick={processPayment}>
                  ငွေပေးချေမည်
                </Button>
                <Button block fill="outline" onClick={() => setCartVisible(false)}>
                  ဆက်ရွေးမည်
                </Button>
              </Space>
            </div>
          )}
        </div>
        <SafeArea position="bottom" />
      </Popup>

      {/* Payment Popup */}
      <Popup
        visible={paymentVisible}
        onMaskClick={() => setPaymentVisible(false)}
        position="bottom"
        bodyStyle={{ borderTopLeftRadius: 16, borderTopRightRadius: 16 }}
      >
        <div className="payment-popup">
          <h3>💳 ငွေပေးချေနည်း ရွေးပါ</h3>
          
          <Radio.Group
            value={selectedPayment}
            onChange={setSelectedPayment}
          >
            <Space direction="vertical" block>
              {paymentMethods.map(method => (
                <Radio
                  key={method.id}
                  value={method.id}
                  style={{
                    '--icon-size': '22px',
                    '--font-size': '16px',
                    '--gap': '12px',
                  }}
                >
                  <span style={{ fontSize: 20, marginRight: 8 }}>{method.icon}</span>
                  {method.name}
                </Radio>
              ))}
            </Space>
          </Radio.Group>

          <Divider />
          
          <div className="payment-summary">
            <div className="payment-row">
              <span>ပစ္စည်း ({cartItemCount} ခု)</span>
              <span>{formatPrice(cartTotal)}</span>
            </div>
            <div className="payment-row total">
              <span>ပေးရန်စုစုပေါင်း</span>
              <span>{formatPrice(cartTotal)}</span>
            </div>
          </div>

          <Space direction="vertical" block style={{ marginTop: 16 }}>
            <Button block color="success" size="large" onClick={completeSale}>
              ✓ အတည်ပြု
            </Button>
            <Button block fill="outline" onClick={() => setPaymentVisible(false)}>
              ပြန်သွားမည်
            </Button>
          </Space>
        </div>
        <SafeArea position="bottom" />
      </Popup>
    </div>
  )
}

export default App
