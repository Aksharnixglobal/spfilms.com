# 🎬 SP Films - Cinema-First Website

A stunning, cinematic website for SP Films that feels like opening credits of a movie, not a template.

## ✨ Features

### 🎥 Cinema-First Design
- **Fullscreen cinematic hero video** with dark theme and gold accents
- **Movie-title style animations** for text reveals
- **Interactive horizontal film reel** instead of traditional gallery
- **Story-based content** that reveals line by line on scroll
- **Luxury booking experience** with step-by-step cinematic form

### 📱 Mobile-First Experience
- **Vertical video support** for mobile devices
- **Swipe gestures** for film reel navigation
- **Touch-friendly interactions** with larger touch targets
- **Smooth scrolling** and butter-smooth animations
- **Progressive enhancement** for different devices

### 🎨 Design Elements
- **Color Scheme**: Matte Black (#0d0d0d) + Soft Gold (#d4af37)
- **Typography**: Cinzel (cinematic serif) + Inter (modern sans-serif)
- **Animations**: Scroll-triggered reveals, 3D transforms, particle effects
- **Video Integration**: Auto-play background videos, interactive playback

## 🚀 Setup Instructions

### 1. Video Content
Add these video files to your project directory:

```
/videos/
├── hero-video.mp4         # Cinematic hero background (1920x1080, 10-15s loop)
├── behind-scenes.mp4      # Behind-the-scenes content (1920x1080)
├── wedding-1.mp4          # Wedding portfolio video
├── wedding-2.mp4          # Wedding portfolio video
├── prewedding-1.mp4       # Pre-wedding portfolio video
├── event-1.mp4            # Event portfolio video
└── portrait-1.mp4         # Portrait portfolio video
```

**Video Requirements:**
- Format: MP4 (H.264)
- Resolution: 1920x1080 minimum
- Duration: 10-30 seconds for portfolio, 10-15 seconds for hero loop
- File size: Keep under 10MB for web optimization

### 2. Update Video Paths
Once you have your videos, update the src attributes in `index.html`:

```html
<!-- Hero video -->
<source src="videos/hero-video.mp4" type="video/mp4">

<!-- Behind-the-scenes video -->
<source src="videos/behind-scenes.mp4" type="video/mp4">

<!-- Portfolio videos -->
<source src="videos/wedding-1.mp4" type="video/mp4">
<!-- etc... -->
```

### 3. Optimization Tips
1. **Compress videos** using tools like HandBrake or online compressors
2. **Add poster images** as fallbacks for slow connections
3. **Consider lazy loading** for portfolio videos
4. **Test on different devices** for performance

## 🎬 Key Sections

### Hero Section
- **Fullscreen video background** with cinematic overlay
- **Movie-title animations** that reveal word by word
- **Two CTA buttons**: "Watch Our Work" and "Book Your Story"

### Story Section
- **Scroll-triggered text reveals**: "We don't take photos. We freeze emotions..."
- **Behind-the-scenes video** that auto-plays when in view
- **Cinematic typography** with gold accents

### Interactive Film Reel
- **Horizontal scrolling gallery** with video thumbnails
- **Category filtering**: All Films, Weddings, Pre-Weddings, Events, Portrait Films
- **Auto-play on hover** with smooth animations
- **Full-screen video modal** on click

### Luxury Booking Experience
- **4-step booking process** with smooth transitions
- **Cinematic form design** with custom inputs
- **Movie ticket confirmation** with unique ticket number
- **Social media integration** in final step

## 📱 Mobile Features

### Touch Interactions
- **Swipe gestures** for film reel navigation
- **Touch-to-play** video previews
- **Hamburger menu** with smooth animations
- **Vertical video optimization**

### Performance
- **Mobile-first CSS** with progressive enhancement
- **Touch-friendly button sizes**
- **Optimized video loading** for mobile connections
- **Smooth 60fps animations**

## 🛠️ Technical Details

### Technologies Used
- **HTML5** with semantic structure
- **CSS3** with modern features (Grid, Flexbox, Custom Properties)
- **Vanilla JavaScript** for interactions
- **Particles.js** for background effects
- **Font Awesome** for icons
- **Google Fonts** (Cinzel + Inter)

### Browser Support
- **Modern browsers** (Chrome, Firefox, Safari, Edge)
- **iOS Safari** and **Chrome Mobile**
- **Progressive enhancement** for older browsers
- **Responsive design** for all screen sizes

## 🎨 Customization

### Colors
Update the CSS custom properties in `:root`:
```css
:root {
    --primary-color: #d4af37;      /* Soft Gold */
    --black-matte: #0d0d0d;        /* Matte Black */
    --gold-soft: #f4e4a6;          /* Light Gold */
    /* ... */
}
```

### Typography
Change fonts by updating the font imports and variables:
```css
--font-cinematic: 'Cinzel', serif;    /* For titles */
--font-modern: 'Inter', sans-serif;   /* For body text */
```

### Content
- Update portfolio categories in the film reel section
- Customize booking form fields
- Modify social media links
- Add your contact information

## 🚀 Launch Checklist

- [ ] Add all video content
- [ ] Update contact information
- [ ] Test on mobile devices
- [ ] Optimize video file sizes
- [ ] Add Google Analytics (optional)
- [ ] Set up form handling backend
- [ ] Test booking flow end-to-end
- [ ] Add social media links
- [ ] Verify all animations work smoothly
- [ ] Test loading times

## 🎬 Result

Your SP Films website will:
- **Feel cinematic**, not templated
- **Stand out** from 90% of photography websites
- **Convert visitors** with the luxury booking experience
- **Work beautifully** on all devices
- **Load fast** with optimized assets

This is a premium, cinema-first website that positions SP Films as a luxury brand in the film industry! 🔥✨