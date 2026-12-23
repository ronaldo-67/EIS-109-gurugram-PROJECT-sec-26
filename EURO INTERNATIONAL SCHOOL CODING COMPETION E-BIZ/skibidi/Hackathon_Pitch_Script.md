# NITROGEN — Hackathon Presentation Script

**Project:** NITROGEN — a PC hardware e-commerce storefront
**Files:** `index.html` (structure + Tailwind styling) and `script.js` (all interactivity)
**Stack:** HTML5, Tailwind CSS (CDN), vanilla JavaScript (no frameworks)
**Products shown:** AMD Ryzen 9 9950X3D ($165), AMD Radeon RX 9070 XT ($599), Corsair Vengeance RGB DDR5-6000 16GB ($199), ASUS TUF Gaming X870-PLUS WiFi ($270), MSI MAG A750GL 750W PSU ($90)

---

## 1. The 10-Second Hook

> "Building a PC means juggling five different parts, five different stores, and five different prices. NITROGEN puts the whole build in one place — browse it like a showcase, add it to a cart in one click, check out in seconds."

## 2. The 30-Second Elevator Pitch (for judges walking by)

> "Hi, this is NITROGEN — a single-page PC hardware store. Every component gets its own full-screen showcase: CPU, GPU, RAM, motherboard, and power supply. The slider auto-rotates and the top menu jumps straight to any part. Click 'Add to Cart' and a live cart tracks quantities, subtotals, and the total, then takes your delivery address and confirms the order. It's built with HTML, Tailwind CSS, and about 240 lines of pure JavaScript — I'd love to show you a 30-second demo."

---

## 3. The 2-Minute Pitch (word-for-word)

*[Stand next to the screen with the page already open. Speak slowly — this is about 300 words.]*

"Hi everyone, I'm **[Your Name]** from **[School / Team]**. Have you ever tried to build a gaming PC and spent hours checking whether this CPU works with that motherboard, or whether this power supply can handle that graphics card? That's the problem we're solving. Our project is **NITROGEN** — a one-stop PC hardware store that makes choosing and buying parts simple, visual, and fast.

Let me show you. This is our homepage. Instead of a boring list of products, each component gets its own full-screen showcase — the Ryzen 9 CPU, the Radeon RX 9070 XT graphics card, Corsair Vengeance RAM, an ASUS TUF motherboard, and an MSI power supply. The slider moves on its own every five seconds, and you can browse with the arrows, the dots at the bottom, or the menu at the top — watch, I'll click **GPU**, and it jumps straight to the graphics card.

Now the best part: shopping. **[Click Add to Cart]** One click and the product is in the cart — the counter at the top updates instantly. Let's add another one. **[Click again]** See how it groups the same item and doubles the quantity instead of repeating the row? Behind the scenes we keep a cart **array** — each item stores a name, price, and quantity — and our `updateCart` function recalculates every subtotal and the total in real time. **[Open cart]** Here you can see each item's subtotal, remove anything you don't want, and watch the total update. Hit **BUY NOW**, enter your delivery address, and you get an instant order confirmation. **[Complete checkout]**

We built this with HTML, Tailwind CSS for the responsive design, and **pure JavaScript** — no frameworks, no libraries for the logic. Everything you just saw is about 240 lines of clean vanilla JS.

NITROGEN isn't just a product page — it's a complete shopping experience. Next, we want real payments, user accounts, and a **compatibility checker** that tells you if your parts work together before you buy. Thank you — we're happy to take questions."

---

## 4. The 5-Minute Version (with timings)

### 0:00 – 0:30 | Hook
"Hi, I'm **[Name]** from **[School]**. Quick question: what do you do when you want to build a PC? Most people open ten tabs, compare prices across five websites, and still aren't sure they picked the right parts. **NITROGEN** fixes that — one store, five core components, one smooth checkout. Here's our one-liner: **'Engineered for peak performance, speed, and zero bottlenecks'** — that's actually our footer tagline."

### 0:30 – 1:00 | Problem & Who It's For
"Our users are first-time PC builders and gamers who know *what* they want but not *where* to get it. Buying PC parts online is fragmented and confusing. We wanted the shopping experience to feel as premium as the hardware itself: bold visuals, zero clutter, no sign-up wall."

### 1:00 – 1:30 | Solution Overview & Tech Stack
"On the surface it's one page. Under the hood it's four systems working together:
1. A **full-screen product slider** on the hero section,
2. A **shopping cart engine**,
3. A **checkout flow**, and
4. A **smart navigation** that syncs the top menu and footer with the slider.
We used **HTML5** for structure, **Tailwind CSS** for styling and responsiveness, and **vanilla JavaScript** for all the logic — no React, no libraries. The whole script is around 240 lines, so we can explain every single one."

### 1:30 – 2:45 | LIVE DEMO
*Follow this exact click order so nothing surprises you:*

| Step | What to do | What to say |
|------|------------|-------------|
| 1 | Open `index.html` (press F11 for full screen) | "This is the landing view — the Ryzen 9 CPU slide." |
| 2 | Click the right arrow, then the left arrow | "Prev and next arrows, with a smooth 700-millisecond slide transition." |
| 3 | Click a dot at the bottom | "Dots are generated automatically by JavaScript — one per product." |
| 4 | Click **GPU** in the top nav | "Clicking the menu doesn't just scroll — it finds the slide containing the GPU and jumps straight to it." |
| 5 | On the GPU slide, click **Add to Cart** twice | "Cart counter says 2. Adding the same product again increases the quantity instead of making a duplicate row." |
| 6 | Click the right arrow to reach RAM, then **Add to Cart** once | "Cart counter is now 3." |
| 7 | Click **Cart (3)** in the top-right | "The cart panel opens: two RX 9070 XTs at $599 each, one RAM kit at $199, subtotals and grand total of $1,397.00." |
| 8 | Click **Remove** next to the RAM | "One click removes it — total drops to $1,198.00 and the counter updates." |
| 9 | Click **BUY NOW**, enter an address like `42 Demo Street, Pune`, press OK | "It validates the address, shows an order confirmation with the total and Cash on Delivery, then clears the cart and closes the panel." |
| 10 | *(Optional, 10 seconds)* Open cart again and click **BUY NOW** with nothing in it | "Empty-cart guard — it won't let you check out with zero items." |

*Demo tip: if a typed prompt feels risky, use the address you practiced. Never debug live — if something odd happens, smile and narrate what should happen.*

### 2:45 – 4:15 | Under the Hood (how the code works)

**A. The layout — `index.html`**
- One page with four regions: the fixed **nav bar** (logo, links, cart counter), the **slider**, the **cart panel**, and the **footer**.
- Tailwind classes handle everything: spacing, colors, transitions, and responsive breakpoints (`md:` for tablets/desktop). `overflow-x-hidden` on the body stops the extra-wide slider from creating a horizontal scrollbar.
- Every product has an **Add to Cart** button carrying its own data: `data-name="AMD Radeon RX 9070 XT"` and `data-price="599"`. That means **adding a new product needs zero JavaScript changes** — just another HTML slide.

**B. The slider — `script.js` lines 155–210**
- The wrapper `.sliderWrapper` is 500vw wide; each of the five `.sliderItem` slides is 100vw wide.
- `updateSlider()` sets `wrapper.style.transform = translateX(-currentIndex * 100vw)` — CSS handles the 700ms easing animation.
- `nextSlide()` and `previousSlide()` increment or decrement `currentIndex`, and wrap around at both ends so it loops forever.
- Autoplay uses `setInterval(nextSlide, 5000)`. Whenever the user clicks an arrow, a dot, or a menu link, `restartAutoSlide()` clears the timer and starts a fresh one — so the auto-slide never fights the user.

**C. The cart engine — `script.js` lines 5–113**
- State is a simple array: `let cart = []`. Each entry is `{ name, price, quantity }`.
- `document.querySelectorAll(".buyButton").forEach(...)` attaches a click listener to every button. The listener reads `this.dataset.name` and `this.dataset.price`, then uses `cart.find()` to check if the item already exists: if yes, `quantity++`; if no, `cart.push(...)`.
- `updateCart()` is the single source of truth: it clears the panel, loops over the cart, creates each row with `document.createElement` and `textContent`, calculates per-item subtotal (`price * quantity`), accumulates the grand total, formats it with `toFixed(2)`, and updates both the cart panel and the navbar counter.
- Remove uses `cart.splice(index, 1)` and re-renders.

**D. Checkout — `script.js` lines 119–148**
- Guard 1: empty cart → alert "Your cart is empty!" and stop.
- Guard 2: address is cancelled or blank → alert "Please enter a valid delivery address." and stop.
- Grand total is computed with `cart.reduce(...)`.
- On confirmation: order summary alert (address, total, Cash on Delivery), then `cart = []`, `updateCart()`, and the panel closes — ready for the next customer.

**E. Smart navigation — `script.js` lines 217–243**
- Every nav link calls `jumpToSlide(id)`. It finds the element with that id (e.g., `#GPU`), walks up with `.closest(".sliderItem")` to find which slide it lives in, converts that to an index, updates the slider, restarts autoplay, and smooth-scrolls to the top.
- Footer product links reuse the exact same function through `data-target`, so we wrote the logic once.

### 4:15 – 4:45 | Challenges We Solved
- **"Don't duplicate products in the cart."** Solved with `find()` + quantity increment before rendering.
- **"The autoplay kept moving the slide right after someone clicked."** Solved by restarting the timer on every manual interaction.
- **"Jumping from the menu to the right slide."** Solved by linking each nav item to an id and using `closest()` to map DOM position to slide index.
- **"Safe re-rendering."** Cart rows are built with `textContent` instead of raw HTML, so product names can't inject markup.

### 4:45 – 5:00 | Roadmap & Close
"Today NITROGEN is a fully working front-end prototype: browse, add to cart, manage quantities, and check out with Cash on Delivery. Our roadmap has three steps: **persist the cart** with `localStorage` or user accounts, **real payments** through a payment gateway, and a **PC compatibility checker** that warns you if a CPU socket or PSU wattage doesn't match. NITROGEN — build your rig without the headache. Thank you!"

---

## 5. Code Cheat Sheet (if a judge points at the screen)

| Feature | Where | One-line explanation |
|---------|-------|----------------------|
| Page structure | `index.html` lines 34–206 | Fixed nav, 5-slide hero slider, cart panel, 4-column footer |
| Styling / responsiveness | `index.html` + Tailwind CDN | Utility classes; `md:` breakpoints; `overflow-x-hidden` on body |
| Product data | `index.html` lines 99–104 etc. | `data-name` and `data-price` attributes on each `.buyButton` |
| Slider wrapper | `index.html` line 82 | `w-[500vw]` container holding five `w-screen` slides |
| Autoplay | `script.js` lines 205–210 | `setInterval(nextSlide, 5000)` + restart on interaction |
| Slide change | `script.js` lines 178–188 | `translateX(-currentIndex * 100vw)`; dot highlight update |
| Cart state | `script.js` line 5 | Array of `{ name, price, quantity }` objects |
| Add to cart | `script.js` lines 34–48 | `dataset` read → `find()` → `quantity++` or `push()` |
| Render cart / totals | `script.js` lines 55–102 | DOM built with `createElement`/`textContent`; `toFixed(2)` |
| Remove item | `script.js` lines 109–112 | `cart.splice(index, 1)` then re-render |
| Checkout | `script.js` lines 119–148 | Validation guards → `reduce()` total → confirm → reset |
| Nav / footer jump | `script.js` lines 217–243 | `closest(".sliderItem")` → index → `updateSlider()` + smooth scroll |

---

## 6. Likely Judge Questions & Model Answers

**Q: What framework did you use?**
A: Only Tailwind CSS via CDN for styling. All logic is vanilla JavaScript — around 240 lines. We chose vanilla because the app is small enough that a framework would add weight without benefit, and we understand every line.

**Q: Where is the cart stored? What happens on refresh?**
A: In-memory, in a JavaScript array. Refresh clears it. The next step is `localStorage` for guests and a database for signed-in users.

**Q: What if I add the same product twice?**
A: `cart.find()` matches by name; quantity goes from 1 to 2, the subtotal doubles, and only one row appears.

**Q: Is the checkout real? Is it secure?**
A: This is a front-end prototype — checkout uses `prompt`/`alert` with Cash on Delivery and no real payment is processed. For production we'd add a payment gateway and validate everything again on a server. Product names are rendered with `textContent`, not `innerHTML`, so the cart isn't vulnerable to markup injection.

**Q: How is it responsive?**
A: Tailwind's `md:` breakpoints adjust the nav on smaller screens, slides are sized in `vw`, and the body hides horizontal overflow so mobile users never see sideways scroll.

**Q: What was the hardest bug?**
A: Keeping the autoplay slider and manual navigation in sync. Manual clicks used to be overridden by the timer a second later — fixed with `restartAutoSlide()`. Also, making the top menu jump to the right slide using `closest(".sliderItem")` instead of hard-coding indices.

**Q: Why "NITROGEN"?**
A: **[Team: prepare your own one-liner — e.g., "It's the element that's everywhere and keeps things cool and fast; that's the experience we want for PC builders."]**

**Q: How would you add a sixth product?**
A: Copy one `.sliderItem` block in the HTML, change the image, title, price, `data-name` and `data-price`. The slider, dots, cart, and navigation all pick it up automatically — no JS edits needed.

**Q: What would you build with more time?**
A: Cart persistence, user accounts, real payments, product search and filters, a compatibility checker (socket, wattage, RAM type), and accessibility upgrades like keyboard controls for the slider.

---

## 7. Team Prep Before the Hackathon (not read aloud)

- **Duplicate IDs to clean up:** `index.html` contains two elements with `id="cartWindow"` (lines 212 and 238) and matching duplicate IDs for `closeCart`, `cartItems`, `cartTotal`, and `buyNow`. JavaScript binds to the **first** one (the dark full-height panel), so the demo works, but the second white-card block (lines 238–255) is dead markup — delete it before judges inspect the code.
- **Mock pricing:** the Ryzen 9 9950X3D is listed at $165, which is placeholder pricing. If a judge notices, say it's sample data for the demo.
- **Static parts:** newsletter "Subscribe" and the footer "Support" links are visual only; don't claim they work.
- **Known roadmap items:** no `localStorage` persistence, no real payment, dots are not keyboard-focusable — presenting these as "next steps" shows self-awareness.
- **Rehearse the demo** at least three times end-to-end, including refreshing the page first so the cart starts at zero.
- **Backup plan:** keep a screen recording of the demo in case the laptop or projector fails.

---

## 8. Delivery Tips

- Don't read code line-by-line to judges — explain **what** each part does and **why** you chose it.
- During the demo, keep your hands moving and narrate the result *before* the click ("watch the counter jump to 2").
- If you run out of time, the 2-minute pitch plus the first seven demo steps is the complete story.
- End with the roadmap and an invitation for questions — it buys you time and shows confidence.
