// All English content. Its pair is id.js; `npm test` reports any mismatch.
export default {
  profil: {
    nama: ['Ravelino', 'Radissey'],
    pembuka: 'Software engineer building web apps from database to interface.'
  },
  proyek: [
    {
      id: 'antre',
      judul: 'Antre',
      ringkas: 'A barbershop queue demo. Take a number on your phone, come when you are called.',
      uraian: 'Customers pull a ticket on their phone and watch their place in line move on its own. As soon as the barber calls a number, the server sends the change to the phones and the waiting room TV, with no page reload.',
      fitur: [
        'Three screens connected live: customer phone, barber, and TV',
        'Numbers are never duplicated, even when many people take one at once',
        'Waiting time estimate based on haircut length and number of chairs',
        'A home page you can play with right away, without waiting for the server'
      ],
      teknologi: [
        'Go',
        'React',
        'TypeScript',
        'PostgreSQL'
      ],
      catatan: 'This is a demo: the barbershop, names, and queue are samples. Each demo lasts 24 hours.',
      gambar: [
        { src: 'proyek/antre/beranda.jpg', alt: 'Antre home page simulating the phone, TV, and barber screens; number A-015 is being called', w: 1440, h: 900 },
        { src: 'proyek/antre/tukang.jpg', alt: 'Barber screen with two chairs, the waiting list, and a QR code for customers', w: 1440, h: 900 },
        { src: 'proyek/antre/tv.jpg', alt: 'Waiting room TV with the called number in yellow', w: 1440, h: 900 },
        { src: 'proyek/antre/ponsel.jpg', alt: 'Three phone views: pulling a ticket, waiting, and being called', w: 1440, h: 900 }
      ],
      tautan: [
        {
          label: 'Try it live',
          nilai: 'GitHub Pages',
          href: 'https://ravelino-r.github.io/Antre/'
        },
        {
          label: 'View code',
          nilai: 'GitHub',
          href: 'https://github.com/Ravelino-R/Antre'
        }
      ]
    },
    {
      id: 'lapang',
      judul: 'Lapang',
      ringkas: 'A badminton court booking demo. No two people can book the same hour.',
      uraian: 'Players pick a free hour on their phone without creating an account. If two people book the same hour at once, the database accepts one and rejects the other.',
      fitur: [
        'Live schedule: an hour someone else just booked turns to “taken” without a reload',
        'Double bookings are rejected by the database, not just by the interface',
        'Owner page for recording phone bookings, holidays, and prices',
        'Simulated payment by QR or transfer, with a 15-minute limit'
      ],
      teknologi: [
        'Astro',
        'TypeScript',
        'Supabase',
        'PostgreSQL'
      ],
      catatan: 'This is a demo: each sample sports hall lasts 24 hours, then is deleted. Payments are simulated, with no real money.',
      gambar: [
        { src: 'proyek/lapang/jadwal.jpg', alt: 'Schedule for three courts with two hours selected on court 1', w: 1440, h: 900 },
        { src: 'proyek/lapang/bayar.jpg', alt: 'Simulated payment page with a QR code and the time left', w: 1440, h: 900 },
        { src: 'proyek/lapang/pemilik.jpg', alt: 'Owner page with bookings per court and the details of one booking', w: 1440, h: 900 },
        { src: 'proyek/lapang/ponsel.jpg', alt: 'The Lapang schedule, booking form, and payment on a phone screen', w: 1440, h: 900 }
      ],
      tautan: [
        {
          label: 'Try it live',
          nilai: 'GitHub Pages',
          href: 'https://ravelino-r.github.io/Lapang/'
        },
        {
          label: 'View code',
          nilai: 'GitHub',
          href: 'https://github.com/Ravelino-R/Lapang'
        }
      ]
    },
    {
      id: 'queryclinic',
      judul: 'Query Clinic',
      ringkas: 'A game about curing slow SQL queries on real PostgreSQL. It has five patients.',
      uraian: 'Every query gets an X-ray: each square is one block of the table, and the lit ones are being read. Players prescribe a cure, such as an index or a rewritten query, then take a new X-ray. For the first patient, 1,539 blocks drop to 7.',
      fitur: [
        'PostgreSQL runs right in the browser, with no server, and players can write their own SQL',
        'Scored by blocks read, not milliseconds, so it is fair on every device',
        'A rewritten query must return the same result, also in a second database with different data',
        'Two languages, playable by keyboard, and respects the reduced motion setting'
      ],
      teknologi: [
        'React',
        'TypeScript',
        'PostgreSQL',
        'PGlite',
        'Vitest',
        'Playwright'
      ],
      catatan: 'The data is a sample: 100,000 orders generated in the browser. Postgres is a download of about 5.7 MB. Progress is stored only in the browser.',
      gambar: [
        { src: 'proyek/queryclinic/sembuh.jpg', alt: 'Two X-ray films on a lightbox: 1,539 lit blocks before adding an index, 7 blocks after', w: 1440, h: 900 },
        { src: 'proyek/queryclinic/kasir.jpg', alt: 'The checkout patient is not cured yet: writes are light, but three other queries became slow', w: 1440, h: 900 },
        { src: 'proyek/queryclinic/rapor.jpg', alt: 'Report with the films of all five patients after they were cured', w: 1440, h: 900 },
        { src: 'proyek/queryclinic/ponsel.jpg', alt: 'Three phone views: the start page, a cured patient, and the prescription choices', w: 1440, h: 900 }
      ],
      tautan: [
        {
          label: 'Play',
          nilai: 'GitHub Pages',
          href: 'https://ravelino-r.github.io/QueryClinic/'
        },
        {
          label: 'View code',
          nilai: 'GitHub',
          href: 'https://github.com/Ravelino-R/QueryClinic'
        }
      ]
    },
    {
      id: 'flashcrowd',
      judul: 'Flash Crowd',
      ringkas: 'A game about saving an online shop that crashes during a flash sale. It has five challenges.',
      uraian: 'Thousands of shoppers arrive at once. Players find the part that is overwhelmed, install fixes within a budget, then open the shop again. The same crowd is replayed side by side, so it is easy to see whether a fix helped or made things worse.',
      fitur: [
        'Five challenges, from too few servers to a database outage',
        'Every shopper is simulated one by one, and the results are checked against queueing formulas',
        'A living street in front of the shop: the queue moves, and people, buildings, and traffic can be clicked',
        'Two languages, playable by keyboard, with motion that can be turned off'
      ],
      teknologi: [
        'React',
        'TypeScript',
        'Canvas',
        'Vitest',
        'Playwright'
      ],
      catatan: 'The shop and its shoppers are simulated, not real data. Progress is stored only in the browser.',
      gambar: [
        { src: 'proyek/flashcrowd/banding.jpg', alt: 'Two shops facing the same crowd: four servers are still packed, three servers with a cache run smoothly', w: 1440, h: 900 },
        { src: 'proyek/flashcrowd/hasil.jpg', alt: 'Attempt result reading Toko selamat (shop saved), with a comparison table and a chart of shoppers per second', w: 1440, h: 900 },
        { src: 'proyek/flashcrowd/beranda.jpg', alt: 'Flash Crowd start page with people queueing outside the shop and traffic on the road', w: 1440, h: 900 },
        { src: 'proyek/flashcrowd/ponsel.jpg', alt: 'Three phone views: the start page, a packed shop, and the result', w: 1440, h: 900 }
      ],
      tautan: [
        {
          label: 'Play',
          nilai: 'GitHub Pages',
          href: 'https://ravelino-r.github.io/FlashCrowd/'
        },
        {
          label: 'View code',
          nilai: 'GitHub',
          href: 'https://github.com/Ravelino-R/FlashCrowd'
        }
      ]
    },
    {
      id: 'bughunt',
      judul: 'Bug Hunt',
      ringkas: 'A game about testing an online shop that is broken on purpose. It hides ten bugs.',
      uraian: 'Players shop as usual, light up the part that is wrong with a torch, then put together a bug report. The game replays the reported steps in a fresh shop. If the bug shows up again, it goes into the jar.',
      fitur: [
        'Ten bugs across three levels, from a typo to a coupon that carries over into the next order',
        'Reports are judged on the faulty part, the broken rule, and the steps to reproduce it',
        'Automated tests prove that each bug breaks a shop rule and can be triggered',
        'Two languages, playable by mouse, touch, or keyboard'
      ],
      teknologi: [
        'React',
        'TypeScript',
        'Vitest',
        'Playwright'
      ],
      catatan: 'The shop, items, and orders are samples. Progress is stored only in the browser.',
      gambar: [
        { src: 'proyek/bughunt/senter.jpg', alt: 'The Toko Rimba shop in the dark, with the torch on the discount row and three bugs in the jar', w: 1440, h: 900 },
        { src: 'proyek/bughunt/laporan.jpg', alt: 'Bug report form with choices for what happened, the steps, and the shop rule', w: 1440, h: 900 },
        { src: 'proyek/bughunt/beranda.jpg', alt: 'Bug Hunt start page with five colourful bugs above the title', w: 1440, h: 900 },
        { src: 'proyek/bughunt/ponsel.jpg', alt: 'Three phone views: the shop, the torch, and the report form', w: 1440, h: 900 }
      ],
      tautan: [
        {
          label: 'Play',
          nilai: 'GitHub Pages',
          href: 'https://ravelino-r.github.io/BugHunt/'
        },
        {
          label: 'View code',
          nilai: 'GitHub',
          href: 'https://github.com/Ravelino-R/BugHunt'
        }
      ]
    },
    {
      id: 'topupshop',
      judul: 'TopUpShop',
      ringkas: 'A game top-up demo that works like a toy machine.',
      uraian: 'Buyers pick a game cartridge from the shelf, fill in their account, then press an amount. The receipt prints right beside the machine, with fees and promo discounts included.',
      fitur: [
        'Endless rotating cartridge shelf, with search and filters',
        'Receipt that recalculates whenever a choice changes',
        'Daily promo codes with a countdown to midnight',
        'Sign-up, sign-in, and transaction history for each account'
      ],
      teknologi: [
        'Astro',
        'TypeScript',
        'JavaScript',
        'CSS'
      ],
      catatan: 'Payments and prices are simulated, and accounts are stored only in the browser. Game icons belong to their publishers; TopUpShop is not affiliated with them.',
      gambar: [
        { src: 'proyek/topupshop/beranda.jpg', alt: 'TopUpShop home page with the game cartridge shelf and machine screen', w: 1440, h: 900 },
        { src: 'proyek/topupshop/mesin.jpg', alt: 'Top-up machine with account fields, amount buttons, and receipt', w: 1440, h: 900 },
        { src: 'proyek/topupshop/lunas.jpg', alt: 'Paid receipt after a simulated payment', w: 1440, h: 900 }
      ],
      tautan: [
        {
          label: 'View code',
          nilai: 'GitHub',
          href: 'https://github.com/Ravelino-R/TopUpShop'
        }
      ]
    },
    {
      id: 'mytv',
      judul: 'MyTV',
      ringkas: 'A video sharing site with chapters, notes, and playlists.',
      uraian: 'Viewers can note a key moment at its exact second, then jump back to it with one click. The twelve built-in videos are not recordings but animations drawn live by code.',
      fitur: [
        'Custom player with chapters, speed control, and keyboard shortcuts',
        'Notes pinned to the exact second of a video',
        'Reorderable playlists, watch history, and subscriptions',
        'Video uploads, separate accounts, and light and dark modes'
      ],
      teknologi: [
        'HTML',
        'CSS',
        'JavaScript',
        'Canvas',
        'IndexedDB'
      ],
      catatan: 'This is a demo without a server: accounts, uploads, and notes are stored only in the browser. Channels and view counts are samples.',
      gambar: [
        { src: 'proyek/mytv/beranda.jpg', alt: 'MyTV home page with featured videos and categories', w: 1440, h: 900 },
        { src: 'proyek/mytv/nonton.jpg', alt: 'Watch page with the player, chapters, and notes', w: 1440, h: 900 },
        { src: 'proyek/mytv/playlist.jpg', alt: 'A MyTV playlist in dark mode', w: 1440, h: 900 }
      ],
      tautan: [
        {
          label: 'View code',
          nilai: 'GitHub',
          href: 'https://github.com/Ravelino-R/MyTV'
        }
      ]
    },
    {
      id: 'webtravel',
      judul: 'WebTravel',
      ringkas: 'A villa and car rental site for Bali, with booking through WhatsApp.',
      uraian: 'Travellers pick a villa or a car, see the estimated cost, then send a neatly prepared WhatsApp message. The business owner has no payment system to manage.',
      fitur: [
        'Car rental cost estimate, self-drive or with a driver',
        'Villa search by area, number of bedrooms, and price',
        'Two languages, Indonesian and English',
        'Prices and content live in data files that are checked automatically'
      ],
      teknologi: [
        'Astro',
        'JavaScript',
        'TypeScript',
        'CSS'
      ],
      catatan: 'The names, prices, villas, and photos on this site are still samples.',
      gambar: [
        { src: 'proyek/webtravel/beranda.jpg', alt: 'WebTravel home page with a photo of Mount Batur and the villa search', w: 1280, h: 780 },
        { src: 'proyek/webtravel/hitung-mobil.jpg', alt: 'Car rental cost estimate', w: 1280, h: 780 },
        { src: 'proyek/webtravel/pilih-vila.jpg', alt: 'List of areas on the left and villa photos on the right', w: 1280, h: 660 },
        { src: 'proyek/webtravel/ponsel.jpg', alt: 'WebTravel on a phone screen', w: 1220, h: 820 }
      ],
      tautan: []
    },
    {
      id: 'kitchenware',
      judul: 'KitchenWare',
      ringkas: 'A landing page for a kitchen building business.',
      uraian: 'Visitors drag a slider to turn a sketch into a finished kitchen, then plan their own before asking for a quote.',
      fitur: [
        'Slider from pencil sketch to finished kitchen',
        'Kitchen planner: choose the layout, style, and room size',
        'Gallery with a style filter',
        'Automatic check that blocks the launch while sample content remains'
      ],
      teknologi: [
        'Astro',
        'JavaScript',
        'CSS',
        'Python'
      ],
      catatan: 'The kitchen photos come from Unsplash and are not the work of the business.',
      gambar: [
        { src: 'proyek/kitchenware/hero.jpg', alt: 'KitchenWare landing page with the sketch to finished kitchen slider', w: 1440, h: 900 },
        { src: 'proyek/kitchenware/planner.jpg', alt: 'Kitchen planner with layout, style, and size options', w: 1440, h: 900 },
        { src: 'proyek/kitchenware/gallery.jpg', alt: 'Kitchen gallery with a style filter', w: 1440, h: 900 }
      ],
      tautan: []
    }
  ],
  tentang: {
    judul: 'About me',
    ringkas: 'I’m Ravelino Radissey, an Informatics Engineering graduate who builds websites.',
    uraian: 'I take sites from design to ready to use, from business pages and live queue systems to games in the browser.',
    pengalaman: [
      {
        nama: 'Freelance Web QA',
        tempat: 'PT. Interindo Multimedia, West Jakarta',
        waktu: 'Jan 2026 – May 2026',
        isi: 'Tested web applications by hand before release, wrote test scenarios, and reported bugs with clear steps to reproduce them.'
      },
      {
        nama: 'Backend Development Intern',
        tempat: 'Telkom Indonesia, Antares IoT platform team, Jakarta',
        waktu: 'Feb 2025 – Aug 2025',
        isi: 'Built backend features in Golang and connected them to a React front end, optimized database queries, fixed API bugs, helped raise test coverage, and helped set up services on the production server.'
      },
      {
        nama: 'Full-Stack Development Intern',
        tempat: 'LSIDB, Universitas Tarumanagara, West Jakarta',
        waktu: 'Aug 2024 – Dec 2024',
        isi: 'Built web features with ASP.NET, responsive interfaces with Bootstrap, APIs for internal systems, and SQL Server stored procedures.'
      }
    ],
    pendidikan: [
      {
        nama: 'Bachelor’s Degree in Informatics Engineering',
        tempat: 'Universitas Tarumanagara',
        waktu: '2022 – 2026',
        isi: 'GPA 3.84 / 4.00'
      }
    ],
    keahlian: [
      {
        nama: 'Programming languages',
        isi: 'Golang, C#, Java, Python, JavaScript, TypeScript, C++'
      },
      {
        nama: 'Web',
        isi: 'React, Node.js, ASP.NET, Flask, Astro, Three.js, Bootstrap, HTML, CSS'
      },
      {
        nama: 'Databases',
        isi: 'PostgreSQL, SQL Server, MongoDB, Supabase'
      },
      {
        nama: 'Testing',
        isi: 'Manual testing, test scenarios, bug reports, Vitest, Playwright'
      },
      {
        nama: 'Tools',
        isi: 'Git, GitHub, GitLab, Docker, Linux/WSL, Figma, Microsoft Excel'
      },
      {
        nama: '3D in the browser',
        isi: 'Three.js, used in the 3D version of this portfolio'
      },
      {
        nama: 'Attention to detail',
        isi: 'Phone layouts, keyboard access, reduced motion'
      }
    ],
    tautan: [
      {
        label: 'GitHub profile',
        href: 'https://github.com/Ravelino-R'
      },
      {
        label: 'Download CV',
        nilai: 'PDF',
        href: 'Ravelino_Radissey_CV.pdf'
      }
    ]
  },
  kontak: {
    judul: 'Send a message',
    ringkas: 'Need a website, or looking for someone to join your team?',
    uraian: 'Tell me what you want to build, who it is for, and when you need it.',
    tautan: [
      {
        label: 'WhatsApp',
        nilai: '+62 812-3741-7484',
        href: 'https://wa.me/6281237417484'
      },
      {
        label: 'Email',
        nilai: 'ravelino241@gmail.com',
        href: 'mailto:ravelino241@gmail.com'
      },
      {
        label: 'GitHub',
        nilai: 'Ravelino-R',
        href: 'https://github.com/Ravelino-R'
      }
    ]
  }
}
