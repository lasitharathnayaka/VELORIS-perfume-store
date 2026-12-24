import bcrypt from 'bcryptjs';
import { UserModel } from '../models/User.js';
import { PerfumeModel } from '../models/Perfume.js';
import { CollectionModel } from '../models/Collection.js';
import { OrderModel } from '../models/Order.js';
import { SupportTicketModel } from '../models/SupportTicket.js';
import { ChatMessageModel } from '../models/ChatMessage.js';
import { JournalArticleModel } from '../models/JournalArticle.js';
import { PromoCodeModel } from '../models/PromoCode.js';
import { StoreSettingModel } from '../models/StoreSetting.js';

export async function seedDatabase(force = false): Promise<void> {
  if (force) {
    await Promise.all([
      PerfumeModel.deleteMany({}),
      CollectionModel.deleteMany({}),
      OrderModel.deleteMany({}),
      SupportTicketModel.deleteMany({}),
      ChatMessageModel.deleteMany({}),
      JournalArticleModel.deleteMany({}),
      PromoCodeModel.deleteMany({}),
      StoreSettingModel.deleteMany({}),
    ]);
  }

  // 1. Seed default Admin & Demo Customers
  const adminExists = await UserModel.findOne({ email: 'admin@veloris.lk' });
  if (!adminExists) {
    const adminHash = await bcrypt.hash('veloris2026', 10);
    await UserModel.create({
      name: 'VELORIS Admin',
      email: 'admin@veloris.lk',
      passwordHash: adminHash,
      phone: '+94 11 268 4500',
      role: 'admin',
      tier: 'VIP',
      city: 'Colombo 07',
      street: '42 Ward Place, Colombo 07',
      address: '42 Ward Place, Colombo 07, Sri Lanka',
      postcode: '00700',
      joinedDate: 'Oct 2026',
    });
  }

  const customerCount = await UserModel.countDocuments({ role: 'customer' });
  if (customerCount === 0) {
    const customerHash = await bcrypt.hash('customer123', 10);
    await UserModel.insertMany([
      {
        name: 'Kasun Perera',
        email: 'kasun.perera@veloris.lk',
        passwordHash: customerHash,
        phone: '+94 77 245 8910',
        role: 'customer',
        tier: 'VIP',
        preferredFamily: 'Oud & Warm Woods',
        street: '42 Ward Place, Cinnamon Gardens',
        city: 'Colombo 07',
        postcode: '00700',
        address: '42 Ward Place, Cinnamon Gardens, Colombo 07',
        totalOrders: 2,
        totalSpent: 44500,
        joinedDate: 'Oct 2026',
        notes: 'Prefers smoky oud and rose scents.',
      },
      {
        name: 'Amaya Jayawardena',
        email: 'amaya.j@gmail.com',
        passwordHash: customerHash,
        phone: '+94 71 884 1920',
        role: 'customer',
        tier: 'VIP',
        street: '18 Gregorys Road',
        city: 'Colombo 07',
        postcode: '00700',
        address: '18 Gregorys Road, Colombo 07',
        totalOrders: 1,
        totalSpent: 22200,
        joinedDate: 'Nov 2026',
        notes: 'Requests gift wrapping for orders.',
      },
      {
        name: 'Nuwan Fernando',
        email: 'nuwan.fernando@outlook.com',
        passwordHash: customerHash,
        phone: '+94 76 412 3309',
        role: 'customer',
        tier: 'Member',
        street: '115 Peradeniya Road',
        city: 'Kandy',
        postcode: '20000',
        address: '115 Peradeniya Road, Kandy',
        totalOrders: 1,
        totalSpent: 26700,
        joinedDate: 'Dec 2026',
      },
    ]);
  }

  // 2. Seed Perfumes
  if ((await PerfumeModel.countDocuments()) === 0) {
    await PerfumeModel.insertMany([
      {
        slug: 'midnight-oud',
        name: 'Midnight Oud',
        brand: 'VELORIS',
        keyNote: 'Smoked Oud',
        concentration: 'Eau de Parfum',
        family: 'Oud',
        gender: 'Unisex',
        description:
          'A rich evening blend of smoked oud wood, black cardamom, and soft dark leather.',
        notes: {
          top: ['Black Cardamom', 'Saffron', 'Bergamot'],
          heart: ['Smoked Oud', 'Damask Rose', 'Incense'],
          base: ['Dark Leather', 'Ambergris', 'Sandalwood'],
        },
        intensity: 90,
        longevity: '12+ hrs',
        variants: [
          { sizeMl: 30, price: 9500, inStock: true },
          { sizeMl: 50, price: 15500, inStock: true },
          { sizeMl: 100, price: 22500, inStock: true },
        ],
        images: [
          '/images/oud-nocturne.jpg',
          '/images/hero-bottle.jpg',
          '/images/rose-dobsidienne.jpg',
        ],
        featured: true,
        isNewArrival: false,
      },
      {
        slug: 'golden-amber',
        name: 'Golden Amber',
        brand: 'VELORIS',
        keyNote: 'Warm Amber',
        concentration: 'Eau de Parfum',
        family: 'Oriental',
        gender: 'Unisex',
        description:
          'Warm golden amber and smooth vanilla brightened with sweet mandarin peel and cinnamon.',
        notes: {
          top: ['Mandarin Peel', 'Pink Pepper', 'Neroli'],
          heart: ['Warm Amber', 'Ceylon Cinnamon', 'Ylang-Ylang'],
          base: ['Vanilla', 'Benzoin', 'Tonka Bean'],
        },
        intensity: 82,
        longevity: '10+ hrs',
        variants: [
          { sizeMl: 30, price: 8500, inStock: true },
          { sizeMl: 50, price: 14500, inStock: true },
          { sizeMl: 100, price: 21000, inStock: true },
        ],
        images: [
          '/images/ambre-solaire.jpg',
          '/images/hero-bottle.jpg',
          '/images/oud-nocturne.jpg',
        ],
        featured: true,
        isNewArrival: false,
      },
      {
        slug: 'silver-iris',
        name: 'Silver Iris',
        brand: 'VELORIS',
        keyNote: 'Soft Iris',
        concentration: 'Eau de Parfum',
        family: 'Floral',
        gender: 'Unisex',
        description:
          'Clean, powdery iris blossom layered with smooth cedarwood, white musk, and fresh violet leaf.',
        notes: {
          top: ['Violet Leaf', 'Angelica Seed', 'White Pepper'],
          heart: ['Soft Iris', 'Orris Root', 'Mimosa'],
          base: ['Cedarwood', 'White Musk', 'Vetiver'],
        },
        intensity: 76,
        longevity: '9+ hrs',
        variants: [
          { sizeMl: 30, price: 8200, inStock: true },
          { sizeMl: 50, price: 13800, inStock: true },
          { sizeMl: 100, price: 19500, inStock: true },
        ],
        images: [
          '/images/iris-cendre.jpg',
          '/images/vetiver-noir.jpg',
          '/images/oud-nocturne.jpg',
        ],
        featured: true,
        isNewArrival: false,
      },
      {
        slug: 'smoked-cedar',
        name: 'Smoked Cedar',
        brand: 'VELORIS',
        keyNote: 'Smoked Cedarwood',
        concentration: 'Eau de Parfum',
        family: 'Woody',
        gender: 'Unisex',
        description:
          'Dry roasted cedarwood and crisp juniper berry warmed with toasted spice and smooth moss.',
        notes: {
          top: ['Juniper Berry', 'Elemi Resin', 'Black Pepper'],
          heart: ['Atlas Cedar', 'Smoked Birch', 'Spiced Wood'],
          base: ['Guaiac Wood', 'Oakmoss', 'Soft Musk'],
        },
        intensity: 84,
        longevity: '10+ hrs',
        variants: [
          { sizeMl: 30, price: 7800, inStock: true },
          { sizeMl: 50, price: 13200, inStock: true },
          { sizeMl: 100, price: 18900, inStock: true },
        ],
        images: [
          '/images/cedre-fumee.jpg',
          '/images/oud-nocturne.jpg',
          '/images/hero-bottle.jpg',
        ],
        featured: false,
        isNewArrival: false,
      },
      {
        slug: 'white-neroli',
        name: 'White Neroli',
        brand: 'VELORIS',
        keyNote: 'Bitter Orange',
        concentration: 'Eau de Parfum',
        family: 'Citrus',
        gender: 'Unisex',
        description:
          'Fresh orange blossom and bright bergamot resting on a clean, light white musk finish.',
        notes: {
          top: ['Bitter Orange', 'Bergamot', 'Citrus Leaf'],
          heart: ['Neroli Blossom', 'Orange Blossom', 'White Tea'],
          base: ['White Musk', 'Ambrette Seed', 'Light Woods'],
        },
        intensity: 68,
        longevity: '8+ hrs',
        variants: [
          { sizeMl: 30, price: 7500, inStock: true },
          { sizeMl: 50, price: 12500, inStock: true },
          { sizeMl: 100, price: 17900, inStock: true },
        ],
        images: [
          '/images/neroli-blanc.jpg',
          '/images/ambre-solaire.jpg',
          '/images/iris-cendre.jpg',
        ],
        featured: false,
        isNewArrival: false,
      },
      {
        slug: 'black-vetiver',
        name: 'Black Vetiver',
        brand: 'VELORIS',
        keyNote: 'Earthy Vetiver',
        concentration: 'Eau de Parfum',
        family: 'Fresh',
        gender: 'Unisex',
        description:
          'Crisp earthy vetiver blended with cool grapefruit zest, crushed cypress, and warm amber.',
        notes: {
          top: ['Grapefruit Zest', 'Cypress', 'Clary Sage'],
          heart: ['Earthy Vetiver', 'Nutmeg', 'Geranium'],
          base: ['Dark Amber', 'Cedarwood', 'Patchouli'],
        },
        intensity: 80,
        longevity: '10+ hrs',
        variants: [
          { sizeMl: 30, price: 8000, inStock: true },
          { sizeMl: 50, price: 13500, inStock: true },
          { sizeMl: 100, price: 19200, inStock: true },
        ],
        images: [
          '/images/vetiver-noir.jpg',
          '/images/iris-cendre.jpg',
          '/images/oud-nocturne.jpg',
        ],
        featured: false,
        isNewArrival: false,
      },
      {
        slug: 'velvet-rose',
        name: 'Velvet Rose',
        brand: 'VELORIS',
        keyNote: 'Damask Rose',
        concentration: 'Eau de Parfum',
        family: 'Floral',
        gender: 'Unisex',
        description:
          'A rich blend of deep Damask rose and smoked oud, lifted by red saffron and fresh bergamot.',
        notes: {
          top: ['Bergamot', 'Pink Peppercorn'],
          heart: ['Damask Rose', 'Red Saffron', 'Night Jasmine'],
          base: ['Smoked Oud', 'Dark Amber', 'Warm Resin'],
        },
        intensity: 85,
        longevity: '10+ hrs',
        variants: [
          { sizeMl: 30, price: 9800, inStock: true },
          { sizeMl: 50, price: 16500, inStock: true },
          { sizeMl: 100, price: 24500, inStock: true },
        ],
        images: [
          '/images/rose-dobsidienne.jpg',
          '/images/hero-bottle.jpg',
          '/images/oud-nocturne.jpg',
        ],
        featured: false,
        isNewArrival: true,
      },
      {
        slug: 'ceylon-saffron',
        name: 'Ceylon Saffron',
        brand: 'VELORIS',
        keyNote: 'Spiced Saffron',
        concentration: 'Eau de Parfum',
        family: 'Oriental',
        gender: 'Unisex',
        description:
          'Golden Ceylon cinnamon and Kashmiri saffron folded into honeyed labdanum, warm suede, and aged amberwood.',
        notes: {
          top: ['Kashmiri Saffron', 'Ceylon Cinnamon', 'Blood Orange'],
          heart: ['Labdanum', 'Turkish Rose', 'Cardamom Pod'],
          base: ['Warm Suede', 'Amberwood', 'Bourbon Vanilla'],
        },
        intensity: 88,
        longevity: '12+ hrs',
        variants: [
          { sizeMl: 30, price: 10500, inStock: true },
          { sizeMl: 50, price: 17500, inStock: true },
          { sizeMl: 100, price: 25500, inStock: true },
        ],
        images: [
          '/images/hero-bottle.jpg',
          '/images/ambre-solaire.jpg',
          '/images/oud-nocturne.jpg',
        ],
        featured: false,
        isNewArrival: true,
      },
      {
        slug: 'kandy-sandalwood',
        name: 'Kandy Sandalwood',
        brand: 'VELORIS',
        keyNote: 'Creamy Sandalwood',
        concentration: 'Eau de Parfum',
        family: 'Woody',
        gender: 'Unisex',
        description:
          'Velvety hill-country sandalwood steeped with green cardamom, white cedar, and soft cashmere musk.',
        notes: {
          top: ['Green Cardamom', 'Violet Leaf', 'Bergamot'],
          heart: ['Creamy Sandalwood', 'White Cedar', 'Orris Root'],
          base: ['Cashmere Musk', 'Tonka Bean', 'Warm Amber'],
        },
        intensity: 79,
        longevity: '10+ hrs',
        variants: [
          { sizeMl: 30, price: 8900, inStock: true },
          { sizeMl: 50, price: 14800, inStock: true },
          { sizeMl: 100, price: 21500, inStock: true },
        ],
        images: [
          '/images/cedre-fumee.jpg',
          '/images/vetiver-noir.jpg',
          '/images/ambre-solaire.jpg',
        ],
        featured: false,
        isNewArrival: false,
      },
      {
        slug: 'noir-jasmine',
        name: 'Noir Jasmine',
        brand: 'VELORIS',
        keyNote: 'Night Jasmine',
        concentration: 'Eau de Parfum',
        family: 'Floral',
        gender: 'Unisex',
        description:
          'Intoxicating night-blooming jasmine petals wrapped in black plum, smoked tea, and dark patchouli.',
        notes: {
          top: ['Black Plum', 'Mandarin', 'Pink Pepper'],
          heart: ['Night Jasmine', 'Smoked Black Tea', 'Ylang-Ylang'],
          base: ['Dark Patchouli', 'Benzoin', 'Velvet Musk'],
        },
        intensity: 82,
        longevity: '10+ hrs',
        variants: [
          { sizeMl: 30, price: 9400, inStock: true },
          { sizeMl: 50, price: 15800, inStock: true },
          { sizeMl: 100, price: 23000, inStock: true },
        ],
        images: [
          '/images/rose-dobsidienne.jpg',
          '/images/iris-cendre.jpg',
          '/images/hero-bottle.jpg',
        ],
        featured: false,
        isNewArrival: true,
      },
      {
        slug: 'galle-sea-salt',
        name: 'Galle Sea Salt',
        brand: 'VELORIS',
        keyNote: 'Coastal Driftwood',
        concentration: 'Eau de Parfum',
        family: 'Fresh',
        gender: 'Unisex',
        description:
          'Crisp southern coast sea spray, crushed lime zest, and sun-bleached driftwood over a clean mineral musk.',
        notes: {
          top: ['Sea Salt', 'Ceylon Lime', 'Bergamot'],
          heart: ['Blue Sage', 'Neroli', 'Coastal Cypress'],
          base: ['Sun-Bleached Driftwood', 'White Amber', 'Mineral Musk'],
        },
        intensity: 70,
        longevity: '8+ hrs',
        variants: [
          { sizeMl: 30, price: 7900, inStock: true },
          { sizeMl: 50, price: 13200, inStock: true },
          { sizeMl: 100, price: 18900, inStock: true },
        ],
        images: [
          '/images/neroli-blanc.jpg',
          '/images/vetiver-noir.jpg',
          '/images/iris-cendre.jpg',
        ],
        featured: false,
        isNewArrival: false,
      },
      {
        slug: 'royal-oud-reserve',
        name: 'Royal Oud Reserve',
        brand: 'VELORIS',
        keyNote: 'Aged Agarwood',
        concentration: 'Extrait de Parfum',
        family: 'Oud',
        gender: 'Unisex',
        description:
          'Our rarest Colombo reserve: aged agarwood resin layered with smoked frankincense, dark rose, and myrrh.',
        notes: {
          top: ['Frankincense', 'Nutmeg', 'Saffron'],
          heart: ['Aged Agarwood', 'Dark Rose', 'Cypriol'],
          base: ['Myrrh', 'Dark Leather', 'Ambergris'],
        },
        intensity: 95,
        longevity: '14+ hrs',
        variants: [
          { sizeMl: 30, price: 12500, inStock: true },
          { sizeMl: 50, price: 21000, inStock: true },
          { sizeMl: 100, price: 29500, inStock: true },
        ],
        images: [
          '/images/oud-nocturne.jpg',
          '/images/hero-bottle.jpg',
          '/images/cedre-fumee.jpg',
        ],
        featured: false,
        isNewArrival: true,
      },
    ]);
  }

  // 3. Seed Collections
  if ((await CollectionModel.countDocuments()) === 0) {
    await CollectionModel.insertMany([
      {
        number: 'COLLECTION 01',
        title: 'Dark Oud & Woods',
        subtitle: 'Smoked Resins · Rich Timber',
        description:
          'Bold woody scents built around aged smoked oud, roasted cedarwood, and black cardamom — ideal for evenings and special occasions.',
        image: '/images/oud-nocturne.jpg',
        shopFilter: '/shop?family=oud',
        fragranceSlugs: ['midnight-oud', 'smoked-cedar'],
        notes: ['Smoked Oud', 'Cedarwood', 'Dark Leather'],
      },
      {
        number: 'COLLECTION 02',
        title: 'Warm Ambers',
        subtitle: 'Golden Amber · Earthy Vetiver',
        description:
          'Smooth golden amber and creamy vanilla balanced with crisp earthy vetiver and fresh mandarin peel for a warm, lasting finish.',
        image: '/images/ambre-solaire.jpg',
        shopFilter: '/shop',
        fragranceSlugs: ['golden-amber', 'black-vetiver'],
        notes: ['Warm Amber', 'Vanilla', 'Vetiver'],
      },
      {
        number: 'COLLECTION 03',
        title: 'Soft Florals & Citrus',
        subtitle: 'Damask Rose · Soft Iris · Neroli',
        description:
          'Fresh, refined florals made with Damask rose petals, powdery iris, and crisp bitter orange blossom for effortless daily wear.',
        image: '/images/iris-cendre.jpg',
        shopFilter: '/shop?family=floral',
        fragranceSlugs: ['velvet-rose', 'silver-iris', 'white-neroli'],
        notes: ['Damask Rose', 'Soft Iris', 'Bitter Orange'],
      },
    ]);
  }

  // 4. Seed Orders
  if ((await OrderModel.countDocuments()) === 0) {
    await OrderModel.insertMany([
      {
        orderNumber: 'VL-2026-7314',
        customerName: 'Kasun Perera',
        customerEmail: 'kasun.perera@veloris.lk',
        customerPhone: '+94 77 245 8910',
        date: '18 Dec 2026',
        status: 'Delivered',
        subtotal: 32000,
        discountAmount: 0,
        deliveryFee: 0,
        total: 32000,
        address: '42 Ward Place, Cinnamon Gardens, Colombo 07',
        items: [
          {
            slug: 'velvet-rose',
            name: 'Velvet Rose',
            image: '/images/rose-dobsidienne.jpg',
            sizeMl: 50,
            unitPrice: 16500,
            quantity: 1,
          },
          {
            slug: 'midnight-oud',
            name: 'Midnight Oud',
            image: '/images/oud-nocturne.jpg',
            sizeMl: 50,
            unitPrice: 15500,
            quantity: 1,
          },
        ],
      },
      {
        orderNumber: 'VL-2026-6820',
        customerName: 'Amaya Jayawardena',
        customerEmail: 'amaya.j@gmail.com',
        customerPhone: '+94 71 884 1920',
        date: '21 Dec 2026',
        status: 'Dispatched',
        subtotal: 21000,
        discountAmount: 0,
        deliveryFee: 1200,
        total: 22200,
        address: '18 Gregorys Road, Colombo 07',
        items: [
          {
            slug: 'golden-amber',
            name: 'Golden Amber',
            image: '/images/ambre-solaire.jpg',
            sizeMl: 100,
            unitPrice: 21000,
            quantity: 1,
          },
        ],
      },
      {
        orderNumber: 'VL-2026-6905',
        customerName: 'Nuwan Fernando',
        customerEmail: 'nuwan.fernando@outlook.com',
        customerPhone: '+94 76 412 3309',
        date: '23 Dec 2026',
        status: 'Processing',
        subtotal: 26700,
        discountAmount: 0,
        deliveryFee: 0,
        total: 26700,
        address: '115 Peradeniya Road, Kandy',
        items: [
          {
            slug: 'smoked-cedar',
            name: 'Smoked Cedar',
            image: '/images/cedre-fumee.jpg',
            sizeMl: 50,
            unitPrice: 13200,
            quantity: 1,
          },
          {
            slug: 'black-vetiver',
            name: 'Black Vetiver',
            image: '/images/vetiver-noir.jpg',
            sizeMl: 50,
            unitPrice: 13500,
            quantity: 1,
          },
        ],
      },
    ]);
  }

  // 5. Seed Support Tickets
  if ((await SupportTicketModel.countDocuments()) === 0) {
    await SupportTicketModel.insertMany([
      {
        ticketNumber: 'SUP-2026-4108',
        name: 'Dilani Silva',
        email: 'dilani.silva@gmail.com',
        phone: '+94 77 912 4401',
        topic: 'Perfume Recommendation',
        message:
          'Hi team, which perfume would you recommend as an anniversary gift that lasts well in Colombo evening weather?',
        createdAtLabel: '23 Dec, 18:20',
        status: 'Sent to Admin',
      },
      {
        ticketNumber: 'SUP-2026-3952',
        name: 'Amaya Jayawardena',
        email: 'amaya.j@gmail.com',
        phone: '+94 71 884 1920',
        topic: 'Gift Boxing & Bulk Orders',
        orderNumber: 'VL-2026-6820',
        message: 'Could you please include a blank gift card inside my parcel?',
        createdAtLabel: '21 Dec, 14:05',
        status: 'Replied',
        adminReply:
          'Of course, Amaya! We have included a gold-embossed blank gift card inside your Velvet gift box before dispatch.',
        repliedAt: '21 Dec, 14:40',
      },
    ]);
  }

  // 6. Seed Live Chat Welcome
  if ((await ChatMessageModel.countDocuments()) === 0) {
    await ChatMessageModel.create({
      sender: 'admin',
      text: 'Welcome to VELORIS Colombo! How can our team help you choose or track a perfume today?',
      time: new Date().toLocaleTimeString('en-GB', {
        hour: '2-digit',
        minute: '2-digit',
      }),
    });
  }

  // 7. Seed Journal Articles
  if ((await JournalArticleModel.countDocuments()) === 0) {
    await JournalArticleModel.insertMany([
      {
        category: 'Scent Care',
        title: "How to Make Perfume Last Longer in Sri Lanka's Warm Climate",
        excerpt:
          'Heat and humidity cause lighter notes to evaporate faster. Learn five simple habits to keep your fragrance fresh from morning to evening.',
        readTime: '3 min read',
        date: 'December 2026',
        image: '/images/hero-bottle.jpg',
        featured: true,
        recommendedSlug: 'midnight-oud',
        recommendedName: 'Midnight Oud',
        paragraphs: [
          "In Sri Lanka's warm coastal climate, higher temperatures accelerate how quickly perfume evaporates from your skin. Choosing an Eau de Parfum (EDP) with a rich base of woods, amber, or musk makes an immediate difference in longevity.",
          'Always apply fragrance right after a shower onto lightly moisturised skin. Dry skin absorbs perfume rapidly, whereas an unscented lotion creates a smooth barrier that holds scent molecules for hours longer.',
          'Spray directly onto pulse points — wrists, neck, and behind the ears — without rubbing your wrists together.',
        ],
      },
      {
        category: 'Perfume Guide',
        title: 'Understanding Top, Heart, and Base Notes — A Simple Guide',
        excerpt:
          'Why does a perfume smell different after two hours? Discover how the three layers of a fragrance unfold on your skin.',
        readTime: '4 min read',
        date: 'December 2026',
        image: '/images/rose-dobsidienne.jpg',
        featured: false,
        recommendedSlug: 'velvet-rose',
        recommendedName: 'Velvet Rose',
        paragraphs: [
          'Every fine perfume is built in three stages, often called the fragrance pyramid.',
          'Top notes are your first impression — bright citrus, bergamot, or crisp spice lasting around 15 to 30 minutes.',
          'Heart notes form the true character of the perfume, while base notes provide lasting warmth for 10+ hours.',
        ],
      },
    ]);
  }

  // 8. Seed Promo Codes
  if ((await PromoCodeModel.countDocuments()) === 0) {
    await PromoCodeModel.insertMany([
      {
        code: 'VELORIS10',
        type: 'percentage',
        value: 10,
        minOrder: 10000,
        active: true,
        usageCount: 14,
        description: '10% off orders above Rs. 10,000',
      },
      {
        code: 'COLOMBO1500',
        type: 'fixed',
        value: 1500,
        minOrder: 15000,
        active: true,
        usageCount: 8,
        description: 'Rs. 1,500 off orders above Rs. 15,000',
      },
    ]);
  }

  // 9. Seed Store Settings
  if ((await StoreSettingModel.countDocuments()) === 0) {
    await StoreSettingModel.create({
      key: 'primary',
      storeName: 'VELORIS',
      tagline: 'Colombo · Sri Lanka',
      announcementLeft: 'Free 2ml Sample',
      announcementRight: 'Free Island-Wide Delivery Across Sri Lanka',
      supportEmail: 'support@veloris.lk',
      supportPhone: '+94 11 268 4500',
      studioAddress: '42 Ward Place, Colombo 07, Sri Lanka',
      openingHours: 'Mon – Sat · 10:00 – 19:00',
      expressDeliveryFee: 1200,
    });
  }
}
