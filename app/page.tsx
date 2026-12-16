 "use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Heart, ShoppingBag, Menu, X, Plus, Minus, Star, Sparkles, Instagram, MessageCircle, Trash2, ShoppingCart, Flower2 } from "lucide-react";
import { PRODUCTS, STORE, type Product } from "@/data/store";

type Comment = { id: number; name: string; message: string; date: string };
type CartItem = { id: number; qty: number };

const money = (value: number) => `${STORE.currency}${value.toLocaleString("en-IN")}`;

export default function Home() {
  const [activeTab, setActiveTab] = useState("Home");
  const [filter, setFilter] = useState("All");
  const [liked, setLiked] = useState<number[]>([]);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [comments, setComments] = useState<Record<number, Comment[]>>({});
  const [commentDraft, setCommentDraft] = useState("");
  const [commentName, setCommentName] = useState("");
  const [selected, setSelected] = useState<Product | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [toast, setToast] = useState("");

  useEffect(() => {
    try {
      setLiked(JSON.parse(localStorage.getItem("chrokshette-likes") || "[]"));
      setCart(JSON.parse(localStorage.getItem("chrokshette-cart") || "[]"));
      setComments(JSON.parse(localStorage.getItem("chrokshette-comments") || "{}"));
    } catch {}
  }, []);
  useEffect(() => { localStorage.setItem("chrokshette-likes", JSON.stringify(liked)); }, [liked]);
  useEffect(() => { localStorage.setItem("chrokshette-cart", JSON.stringify(cart)); }, [cart]);
  useEffect(() => { localStorage.setItem("chrokshette-comments", JSON.stringify(comments)); }, [comments]);

  const visibleProducts = useMemo(() => PRODUCTS.filter(p => filter === "All" || p.category === filter), [filter]);
  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);
  const total = cart.reduce((sum, item) => sum + (PRODUCTS.find(p => p.id === item.id)?.price || 0) * item.qty, 0);

  const notify = (message: string) => { setToast(message); window.setTimeout(() => setToast(""), 2200); };
  const toggleLike = (id: number) => setLiked(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);
  const addToCart = (id: number) => {
    setCart(prev => prev.some(item => item.id === id) ? prev.map(item => item.id === id ? { ...item, qty: item.qty + 1 } : item) : [...prev, { id, qty: 1 }]);
    notify("Added to your little bag ♡");
  };
  const updateQty = (id: number, delta: number) => setCart(prev => prev.map(item => item.id === id ? { ...item, qty: item.qty + delta } : item).filter(item => item.qty > 0));
  const postComment = (id: number) => {
    if (!commentDraft.trim()) return;
    const entry = { id: Date.now(), name: commentName.trim() || "Lovely customer", message: commentDraft.trim(), date: "Just now" };
    setComments(prev => ({ ...prev, [id]: [entry, ...(prev[id] || [])] }));
    setCommentDraft("");
    notify("Your comment is posted ✿");
  };
  const buyNow = (product?: Product) => {
    const items = product ? [{ product, qty: 1 }] : cart.map(item => ({ product: PRODUCTS.find(p => p.id === item.id)!, qty: item.qty })).filter(x => x.product);
    if (!items.length) return notify("Your bag is waiting for something cute!");
    const lines = items.map(x => `${x.product.name} x ${x.qty} — ${money(x.product.price * x.qty)}`).join("%0A");
    const message = `Hello Rasha! I'd love to order:%0A${lines}%0A%0ATotal: ${money(items.reduce((s, x) => s + x.product.price * x.qty, 0))}`;
    window.open(`${STORE.whatsapp}?text=${message}`, "_blank");
  };
  const goTo = (tab: string, target?: string) => {
    setActiveTab(tab); setMobileMenu(false);
    if (tab === "Cart") { setCartOpen(true); return; }
    if (target) document.getElementById(target)?.scrollIntoView({ behavior: "smooth" });
    else document.getElementById(tab === "Shop" ? "shop" : "home")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <main>
      <div className="announcement">{STORE.announcement}<span>♡</span></div>
      <header className="header">
        <button className="mobile-toggle icon-btn" onClick={() => setMobileMenu(!mobileMenu)} aria-label="Toggle menu">{mobileMenu ? <X /> : <Menu />}</button>
        <a className="brand" href="#home" onClick={() => setActiveTab("Home")}><span className="brand-flower">✿</span><span>{STORE.name}<small>{STORE.byline}</small></span></a>
        <nav className={mobileMenu ? "nav open" : "nav"}>
          {["Home", "Shop", "Our story", "Love notes"].map(item => <button key={item} className={activeTab === item ? "nav-link active" : "nav-link"} onClick={() => goTo(item, item === "Home" ? "home" : item === "Shop" ? "shop" : item === "Our story" ? "story" : "reviews")}>{item}</button>)}
        </nav>
        <div className="header-actions">
          <button className="icon-btn bag-btn" onClick={() => setCartOpen(true)} aria-label="Open cart"><ShoppingBag size={20}/><span className="cart-count">{cartCount}</span></button>
        </div>
      </header>

      <section className="hero" id="home">
        <div className="hero-copy">
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .7 }} className="eyebrow"><Sparkles size={14}/> LITTLE THINGS, BIG JOY</motion.div>
          <motion.h1 initial={{ opacity: 0, y: 25 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .8, delay: .1 }}>A little bit of<br/><em>handmade</em> magic.</motion.h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .4 }}>Tiny crochet cuties, made slowly and lovingly to add a happy detail to your everyday.</motion.p>
          <motion.div className="hero-buttons" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .55 }}>
            <button className="button button-dark" onClick={() => goTo("Shop", "shop")}>Shop the cuties <ArrowRight size={16}/></button>
            <button className="text-link" onClick={() => goTo("Our story", "story")}>Meet the maker <span>↗</span></button>
          </motion.div>
          <div className="hero-note"><span className="note-star">✳</span><span>HANDMADE WITH LOVE<br/><b>one stitch at a time</b></span></div>
        </div>
        <div className="hero-visual">
          <div className="hero-blob"></div>
          <motion.div className="hero-photo" initial={{ opacity: 0, scale: .92, rotate: 3 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ duration: .9 }}><img src="https://images.unsplash.com/photo-1604881988758-f76ad2f7b6b5?auto=format&fit=crop&w=1100&q=90" alt="Handmade crochet inspired product styling"/></motion.div>
          <div className="floating-sticker sticker-one">made with<br/><b>♡</b></div><div className="floating-sticker sticker-two">YOUR NEW<br/>FAVOURITE ✿</div>
          <span className="sparkle s1">✧</span><span className="sparkle s2">✳</span>
        </div>
      </section>

      <section className="ticker"><div className="ticker-track">{Array.from({length: 4}).map((_, i) => <span key={i}>HANDMADE HAPPINESS <b>✿</b> LITTLE CHARMS, BIG PERSONALITY <b>♡</b> MADE WITH LOVE <b>✳</b></span>)}</div></section>

      <section className="shop-section section-pad" id="shop">
        <div className="section-heading"><div><div className="eyebrow">THE LITTLE SHOP</div><h2>Find your <em>happy charm.</em></h2><p>Pick a tiny something that feels like you.</p></div><button className="view-all" onClick={() => {setFilter("All"); setActiveTab("Shop");}}>View all pieces <ArrowRight size={16}/></button></div>
        <div className="filters">{["All", "Key rings", "Bag charms", "Mini gifts"].map(cat => <button key={cat} onClick={() => setFilter(cat)} className={filter === cat ? "filter active" : "filter"}>{cat}</button>)}</div>
        <div className="product-grid">
          {visibleProducts.map((product, i) => <motion.article className="product-card" key={product.id} layout initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * .06 }}>
            <div className="product-image" onClick={() => setSelected(product)}><img src={product.image} alt={product.name}/><span className="product-tag">{product.tag}</span><button className={liked.includes(product.id) ? "like-btn liked" : "like-btn"} onClick={e => {e.stopPropagation(); toggleLike(product.id);}} aria-label="Like product"><Heart size={17} fill={liked.includes(product.id) ? "currentColor" : "none"}/></button><button className="quick-add" onClick={e => {e.stopPropagation(); addToCart(product.id);}}>Quick add <Plus size={14}/></button></div>
            <div className="product-info"><div><h3>{product.name}</h3><span>{product.category}</span></div><b>{money(product.price)}</b></div>
            <button className="comment-trigger" onClick={() => setSelected(product)}><MessageCircle size={13}/> {comments[product.id]?.length || 0} love notes · View details</button>
          </motion.article>)}
        </div>
      </section>

      <section className="quote-band" id="story"><div className="quote-flower">✿</div><div className="eyebrow">A NOTE FROM RASHA</div><h2>Not just a key ring.<br/><em>A tiny piece of joy.</em></h2><p>Every piece is made by hand, with patience, care and a little bit of whimsy. No two stitches are ever exactly the same — and that's the lovely part.</p><span className="signature">With love, Rasha ♡</span></section>

      <section className="values section-pad"><div className="value-card"><span>01</span><Flower2/><h3>Made by hand</h3><p>Thoughtfully crocheted, one stitch at a time.</p></div><div className="value-card"><span>02</span><Heart/><h3>Made with love</h3><p>Little details that make everyday feel special.</p></div><div className="value-card"><span>03</span><Sparkles/><h3>Made for you</h3><p>Choose your favourite colours and cute combos.</p></div></section>

      <section className="reviews section-pad" id="reviews"><div className="review-top"><div className="eyebrow">THE LOVE CORNER</div><h2>Sweet words & <em>happy hearts.</em></h2><p>Every little love note makes our day.</p></div><div className="review-box"><div className="review-stars">★★★★★</div><blockquote>“The cutest little detail on my everyday bag. You can tell it was made with so much love!”</blockquote><span>— A happy customer</span><div className="review-dots">✿　♡　✿</div></div></section>

      <section className="newsletter"><div><div className="eyebrow">A LITTLE LOVE IN YOUR INBOX</div><h2>Stay in the <em>loop, lovely.</em></h2><p>New drops, cute ideas and little surprises.</p></div><a className="button button-dark" href={STORE.instagram} target="_blank" rel="noreferrer">Follow our journey <Instagram size={16}/></a></section>

      <footer className="footer"><div className="footer-brand"><span>✿ {STORE.name}</span><small>{STORE.byline} · Handmade with love</small></div><div className="footer-links"><button onClick={() => goTo("Home","home")}>Home</button><button onClick={() => goTo("Shop","shop")}>Shop</button><a href={STORE.instagram} target="_blank" rel="noreferrer">Instagram</a><a href={`mailto:${STORE.email}`}>Contact</a></div><div className="copyright">© 2026 {STORE.name}. Made with ♡</div></footer>

      <AnimatePresence>{selected && <motion.div className="modal-backdrop" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onClick={() => setSelected(null)}><motion.div className="product-modal" initial={{y:30, opacity:0, scale:.97}} animate={{y:0, opacity:1, scale:1}} exit={{y:20, opacity:0}} onClick={e => e.stopPropagation()}><button className="modal-close icon-btn" onClick={() => setSelected(null)}><X/></button><img className="modal-image" src={selected.image} alt={selected.name}/><div className="modal-content"><div className="eyebrow">{selected.category}</div><h2>{selected.name}</h2><div className="modal-price">{money(selected.price)}</div><p>{selected.description}</p><button className="button button-dark full" onClick={() => {addToCart(selected.id); setSelected(null);}}>Add to bag <ShoppingBag size={16}/></button><button className="button button-pink full" onClick={() => buyNow(selected)}>Buy now via WhatsApp <ArrowRight size={16}/></button><div className="comments-area"><h3>Leave a little love <Heart size={15}/></h3><input value={commentName} onChange={e=>setCommentName(e.target.value)} placeholder="Your name (optional)"/><textarea value={commentDraft} onChange={e=>setCommentDraft(e.target.value)} placeholder="Write a comment..." rows={3}/><button className="comment-submit" onClick={() => postComment(selected.id)}>Post comment</button>{(comments[selected.id] || []).map(c => <div className="comment" key={c.id}><b>{c.name}</b><small>{c.date}</small><p>{c.message}</p></div>)}</div></div></motion.div></motion.div>}</AnimatePresence>}

      <AnimatePresence>{cartOpen && <motion.div className="drawer-backdrop" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onClick={() => setCartOpen(false)}><motion.aside className="cart-drawer" initial={{x:"100%"}} animate={{x:0}} exit={{x:"100%"}} transition={{type:"spring", damping:28}} onClick={e=>e.stopPropagation()}><div className="drawer-head"><div><div className="eyebrow">YOUR LITTLE BAG</div><h2>Cart <em>({cartCount})</em></h2></div><button className="icon-btn" onClick={()=>setCartOpen(false)}><X/></button></div>{cart.length === 0 ? <div className="empty-cart"><span>♡</span><h3>Your bag is feeling lonely.</h3><p>Add a little handmade happiness.</p><button className="button button-dark" onClick={()=>{setCartOpen(false);goTo("Shop","shop");}}>Explore the shop</button></div> : <><div className="cart-items">{cart.map(item => {const p=PRODUCTS.find(x=>x.id===item.id)!; return <div className="cart-item" key={item.id}><img src={p.image} alt={p.name}/><div className="cart-item-info"><b>{p.name}</b><span>{money(p.price)}</span><div className="qty"><button onClick={()=>updateQty(p.id,-1)}><Minus size={12}/></button><span>{item.qty}</span><button onClick={()=>updateQty(p.id,1)}><Plus size={12}/></button></div></div><button className="remove" onClick={()=>setCart(prev=>prev.filter(x=>x.id!==p.id))}><Trash2 size={15}/></button></div>})}</div><div className="cart-bottom"><div className="subtotal"><span>Subtotal</span><b>{money(total)}</b></div><small>Shipping and final details confirmed with Rasha.</small><button className="button button-dark full" onClick={()=>buyNow()}>Checkout on WhatsApp <ArrowRight size={16}/></button></div></>}</motion.aside></motion.div>}</AnimatePresence>
      <AnimatePresence>{toast && <motion.div className="toast" initial={{opacity:0,y:15}} animate={{opacity:1,y:0}} exit={{opacity:0,y:10}}>{toast}</motion.div>}</AnimatePresence>
    </main>
  );
}
