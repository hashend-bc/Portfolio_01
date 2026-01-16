# Modern Portfolio Website

A responsive, modern portfolio website built with React, Tailwind CSS, and Framer Motion.

## Features

✨ **Modern Design**
- Clean, professional layout with soft colors and rounded corners
- Dark/Light mode toggle
- Responsive design (desktop, tablet, mobile)
- Smooth animations and transitions

🚀 **Sections Included**
- **Navbar** - Sticky navigation with smooth scroll and active link highlighting
- **Hero** - Name, title, tagline, and call-to-action
- **About** - Bio, skills grid with icons, and profile photo
- **Projects** - Project cards with tech stack, GitHub/demo links
- **Experience** - Timeline layout for work and education
- **Contact** - Contact form and social media links

🛠 **Tech Stack**
- React 19
- Tailwind CSS
- Framer Motion (animations)
- React Icons

## Quick Start

1. **Install dependencies**
   ```bash
   yarn install
   ```

2. **Start development server**
   ```bash
   yarn start
   ```

3. **Build for production**
   ```bash
   yarn build
   ```

## Customization Guide

### 1. Personal Information
Edit `src/data/portfolio.js` to update:
- Personal details (name, title, bio, contact info)
- Skills and technologies
- Projects with descriptions and links
- Work experience and education

### 2. Profile Image
Replace the placeholder image URL in `personalInfo.profileImage` with your actual photo.

### 3. Project Images
Update project image URLs in the `projects` array with your actual project screenshots.

### 4. Social Links
Update social media URLs in the `socialLinks` array and throughout components.

### 5. Colors and Styling
Modify `tailwind.config.js` to change:
- Primary colors
- Font families
- Custom spacing/sizing

### 6. Contact Form
The contact form currently shows an alert. To make it functional:
- Integrate with a backend service (Node.js, PHP, etc.)
- Use services like Formspree, Netlify Forms, or EmailJS
- Add form validation and error handling

## Additional Sections (Suggestions)

Consider adding these sections to make your portfolio stand out:

### Testimonials
```jsx
const testimonials = [
  {
    name: "Client Name",
    role: "CEO, Company",
    content: "Excellent work and professional approach...",
    avatar: "/path/to/avatar.jpg"
  }
];
```

### Certifications
```jsx
const certifications = [
  {
    name: "AWS Certified Developer",
    issuer: "Amazon Web Services",
    date: "2023",
    credentialId: "ABC123"
  }
];
```

### Blog/Articles
```jsx
const articles = [
  {
    title: "Building Scalable React Applications",
    excerpt: "Best practices for large React apps...",
    publishDate: "2023-12-01",
    readTime: "5 min read",
    url: "/blog/scalable-react-apps"
  }
];
```

### Achievements/Awards
```jsx
const achievements = [
  {
    title: "Hackathon Winner",
    description: "First place in XYZ Hackathon 2023",
    date: "2023"
  }
];
```

## Performance Tips

1. **Image Optimization**
   - Use WebP format for images
   - Implement lazy loading for project images
   - Optimize image sizes for different screen sizes

2. **Code Splitting**
   - Use React.lazy() for route-based code splitting
   - Implement component-level code splitting for large components

3. **SEO Optimization**
   - Add meta tags and Open Graph tags
   - Implement structured data (JSON-LD)
   - Create a sitemap.xml

## Deployment

### Netlify
1. Build the project: `yarn build`
2. Drag and drop the `build` folder to Netlify
3. Configure custom domain if needed

### Vercel
1. Connect your GitHub repository
2. Vercel will automatically build and deploy

### GitHub Pages
1. Install gh-pages: `yarn add --dev gh-pages`
2. Add to package.json:
   ```json
   "homepage": "https://yourusername.github.io/portfolio",
   "scripts": {
     "predeploy": "yarn build",
     "deploy": "gh-pages -d build"
   }
   ```
3. Deploy: `yarn deploy`

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

MIT License - feel free to use this template for your own portfolio!

---

**Need help customizing?** Feel free to reach out or create an issue in the repository.