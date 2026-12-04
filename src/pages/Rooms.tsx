import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Wifi, Car, Users, Bed, Coffee, Bath, Refrigerator, ChevronLeft, ChevronRight, ArrowUp, Mail, Phone, ShieldAlert } from "lucide-react";
import { cn } from "@/lib/utils";
import { useEffect, useState } from "react";

// Images
import roomPreview from "@/assets/room-preview.png";
import room1_1 from "@/assets/room1-1.png";
import room1_2 from "@/assets/room1-2.png";
import room1_3 from "@/assets/room1-3.png";
import room1_4 from "@/assets/room1-4.png";
import room1_5 from "@/assets/room1-5.png";
import room1_6 from "@/assets/room1-6.png";
import room2_1 from "@/assets/room2-1.png";
import room2_2 from "@/assets/room2-2.png";
import room2_3 from "@/assets/room2-3.png";
import room2_4 from "@/assets/room2-4.png";
import room2_5 from "@/assets/room2-5.png";
import room2_6 from "@/assets/room2-6.png";
import room2_7 from "@/assets/room2-7.png";
import room2_8 from "@/assets/room2-8.png";
import room2_9 from "@/assets/room2-9.png";
import room2_10 from "@/assets/room2-10.png";
import room3_1 from "@/assets/room3-1.png";
import room3_2 from "@/assets/room3-2.png";
import room3_3 from "@/assets/room3-3.png";
import room3_4 from "@/assets/room3-4.png";
import room3_5 from "@/assets/room3-5.png";
import room3_6 from "@/assets/room3-6.png";
import room3_7 from "@/assets/room3-7.png";
import room4_1 from "@/assets/room4-1.png";
import room4_2 from "@/assets/room4-2.png";
import room4_3 from "@/assets/room4-3.png";
import room4_4 from "@/assets/room4-4.png";
import room4_5 from "@/assets/room4-5.png";
import room4_6 from "@/assets/room4-6.png";
import room4_7 from "@/assets/room4-7.png";
import room4_8 from "@/assets/room4-8.png";
import room4_9 from "@/assets/room4-9.png";
import room4_10 from "@/assets/room4-10.png";
import room5_1 from "@/assets/room5-1.png";
import room5_2 from "@/assets/room5-2.png";
import room5_3 from "@/assets/room5-3.png";
import room5_4 from "@/assets/room5-4.png";
import room5_5 from "@/assets/room5-5.png";
import room5_6 from "@/assets/room5-6.png";
import room5_7 from "@/assets/room5-7.png";
import room6_1 from "@/assets/room6-1.png";
import room6_2 from "@/assets/room6-2.png";
import room6_3 from "@/assets/room6-3.png";
import room6_4 from "@/assets/room6-4.png";
import room6_5 from "@/assets/room6-5.png";
import room6_6 from "@/assets/room6-6.png";
import room6_7 from "@/assets/room6-7.png";
import room6_8 from "@/assets/room6-8.png";
import room7_1 from "@/assets/room7-1.png";
import room7_2 from "@/assets/room7-2.png";
import room7_3 from "@/assets/room7-3.png";
import room7_4 from "@/assets/room7-4.png";
import room7_5 from "@/assets/room7-5.png";
import room7_6 from "@/assets/room7-6.png";
import room7_7 from "@/assets/room7-7.png";
import room8_1 from "@/assets/room8-1.png";
import room8_2 from "@/assets/room8-2.png";
import room8_3 from "@/assets/room8-3.png";
import room8_4 from "@/assets/room8-4.png";
import room8_5 from "@/assets/room8-5.png";
import room8_6 from "@/assets/room8-6.png";
import room8_7 from "@/assets/room8-7.png";
import room9_1 from "@/assets/room9-1.png";
import room9_2 from "@/assets/room9-2.png";
import room9_3 from "@/assets/room9-3.png";
import room9_4 from "@/assets/room9-4.png";
import room9_5 from "@/assets/room9-5.png";
import room9_6 from "@/assets/room9-6.png";
import room10_1 from "@/assets/room10-1.png";
import room10_2 from "@/assets/room10-2.png";
import room10_3 from "@/assets/room10-3.png";
import room10_4 from "@/assets/room10-4.png";
import room10_5 from "@/assets/room10-5.png";
import room11_1 from "@/assets/room11-1.png";
import room11_2 from "@/assets/room11-2.png";
import room11_3 from "@/assets/room11-3.png";
import room11_4 from "@/assets/room11-4.png";
import room11_5 from "@/assets/room11-5.png";
import room11_6 from "@/assets/room11-6.png";
import room11_7 from "@/assets/room11-7.png";
import room11_8 from "@/assets/room11-8.png";
import groomsRoom from "@/assets/grooms-room.png";

// Room data with updated prices and multiple images
const rooms = [
  {
    name: "Room 1",
    description: "Sleeps four with one double bed and two single beds. Includes table and seating inside, kitchenette with complimentary coffee, tea and sugar, private bathroom with shower and towels, and outside seating.",
    images: [room1_1, room1_2, room1_3, room1_4, room1_5, room1_6],
    sleeps: 4,
    beds: "1 Double Bed + 2 Single Beds",
  },
  {
    name: "Room 2",
    description: "Sleeps two with one double bed. Includes table and seating inside, kitchenette with complimentary coffee, tea and sugar, private bathroom with shower and towels, and outside seating.",
    images: [room2_1, room2_2, room2_3, room2_4, room2_5, room2_6, room2_7, room2_8, room2_9, room2_10],
    sleeps: 2,
    beds: "1 Double Bed",
  },
  {
    name: "Room 3",
    description: "Sleeps two with one double bed. Includes table and seating inside, kitchenette with complimentary coffee, tea and sugar, private bathroom with shower and towels, and outside seating.",
    images: [room3_1, room3_2, room3_3, room3_4, room3_5, room3_6, room3_7],
    sleeps: 2,
    beds: "1 Double Bed",
  },
  {
    name: "Room 4",
    description: "Sleeps three with one double bed and one single bed. Includes table and seating inside, kitchenette with complimentary coffee, tea and sugar, private bathroom with shower and towels, and outside seating.",
    images: [room4_1, room4_2, room4_3, room4_4, room4_5, room4_6, room4_7, room4_8, room4_9, room4_10],
    sleeps: 3,
    beds: "1 Double Bed + 1 Single Bed",
  },
  {
    name: "Groom's Room",
    description: "Double-sized suite perfect for wedding parties. Fully equipped kitchenette, clothing rack, iron and ironing board, and space for six groomsmen to prepare.",
    images: [room5_1, room5_2, room5_3, room5_4, room5_5, room5_6, room5_7],
    sleeps: 2,
    beds: "1 Double Bed",
    enquiryOnly: true,
  },
  {
    name: "Room 6",
    description: "Sleeps two with one double bed. Includes table and seating inside, kitchenette with complimentary coffee, tea and sugar, private bathroom with shower and towels, and outside seating.",
    images: [room6_1, room6_2, room6_3, room6_4, room6_5, room6_6, room6_7, room6_8],
    sleeps: 2,
    beds: "1 Double Bed",
  },
  {
    name: "Room 7",
    description: "Sleeps two with one double bed. Includes table and seating inside, kitchenette with complimentary coffee, tea and sugar, private bathroom with shower and towels, and outside seating.",
    images: [room7_1, room7_2, room7_3, room7_4, room7_5, room7_6, room7_7],
    sleeps: 2,
    beds: "1 Double Bed",
  },
  {
    name: "Room 8",
    description: "Sleeps two with one double bed. Includes table and seating inside, kitchenette with complimentary coffee, tea and sugar, private bathroom with shower and towels, and outside seating.",
    images: [room8_1, room8_2, room8_3, room8_4, room8_5, room8_6, room8_7],
    sleeps: 2,
    beds: "1 Double Bed",
  },
  {
    name: "Room 9",
    description: "Sleeps two with one double bed. Includes table and seating inside, kitchenette with complimentary coffee, tea and sugar, private bathroom with shower and towels, and outside seating.",
    images: [room9_1, room9_2, room9_3, room9_4, room9_5, room9_6],
    sleeps: 2,
    beds: "1 Double Bed",
  },
  {
    name: "Room 10",
    description: "Sleeps two with one double bed. Includes table and seating inside, kitchenette with complimentary coffee, tea and sugar, private bathroom with shower and towels, and outside seating.",
    images: [room10_1, room10_2, room10_3, room10_4, room10_5],
    sleeps: 2,
    beds: "1 Double Bed",
  },
  {
    name: "Room 11",
    description: "Sleeps two with one double bed. Includes table and seating inside, kitchenette with complimentary coffee, tea and sugar, private bathroom with shower and towels, and outside seating.",
    images: [room11_1, room11_2, room11_3, room11_4, room11_5, room11_6, room11_7, room11_8],
    sleeps: 2,
    beds: "1 Double Bed",
  },
];

interface RoomCardProps {
  name: string;
  description: string;
  images: string[];
  sleeps: number;
  beds: string;
  enquiryOnly?: boolean;
}

function RoomCard({ name, description, images, sleeps, beds, enquiryOnly }: RoomCardProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const hasMultipleImages = images.length > 1;

  const nextImage = () => {
    setCurrentIndex((prev) => (prev + 1) % images.length);
  };

  const prevImage = () => {
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  return (
    <div className="bg-background rounded-xl overflow-hidden card-hover group">
      {/* Image Carousel - All images preloaded for instant transitions */}
      <div className="relative aspect-[3/4] overflow-hidden">
        {images.map((image, index) => (
          <img
            key={index}
            src={image}
            alt={`${name} - Image ${index + 1}`}
            className={cn(
              "absolute inset-0 w-full h-full object-cover transition-opacity duration-150",
              index === currentIndex ? "opacity-100" : "opacity-0"
            )}
          />
        ))}
        
        {/* Navigation arrows - only show if multiple images */}
        {hasMultipleImages && (
          <>
            <button
              onClick={prevImage}
              className="absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-background/80 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-background"
              aria-label="Previous image"
            >
              <ChevronLeft size={18} className="text-foreground" />
            </button>
            <button
              onClick={nextImage}
              className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-background/80 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-background"
              aria-label="Next image"
            >
              <ChevronRight size={18} className="text-foreground" />
            </button>
          </>
        )}
        
        {/* Dots indicator */}
        {hasMultipleImages && (
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5">
            {images.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={cn(
                  "w-2 h-2 rounded-full transition-all",
                  index === currentIndex
                    ? "bg-background w-4"
                    : "bg-background/60 hover:bg-background/80"
                )}
                aria-label={`Go to image ${index + 1}`}
              />
            ))}
          </div>
        )}
      </div>
      
      {/* Content */}
      <div className="p-6">
        <div className="mb-3">
          <h3 className="font-heading text-xl text-foreground">{name}</h3>
        </div>
        
        {/* Room details */}
        <div className="flex items-center gap-4 mb-4 text-muted-foreground">
          <div className="flex items-center gap-1.5">
            <Users size={16} strokeWidth={1.5} />
            <span className="text-sm">Sleeps {sleeps}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Bed size={16} strokeWidth={1.5} />
            <span className="text-sm">{beds}</span>
          </div>
        </div>
        
        {/* Feature icons */}
        <div className="flex items-center gap-3 mb-4">
          <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center" title="Free WiFi">
            <Wifi size={14} className="text-primary" strokeWidth={1.5} />
          </div>
          <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center" title="Free Parking">
            <Car size={14} className="text-primary" strokeWidth={1.5} />
          </div>
          <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center" title="En-suite Bathroom">
            <Bath size={14} className="text-primary" strokeWidth={1.5} />
          </div>
        </div>
        
        <p className="font-body text-muted-foreground text-sm mb-5 leading-relaxed">
          {description}
        </p>

        {enquiryOnly ? (
          <>
            <p className="bg-secondary/60 rounded-lg p-4 mb-5 font-body font-medium text-base md:text-lg text-foreground leading-relaxed">
              Please contact our reservations team directly to book the Groom's Room. The Groom's Room is not included in Goedgeleven wedding packages and must be booked separately through Aló Accommodation.
            </p>
            <Button variant="outline" size="default" className="w-full" asChild>
              <Link to="/contact?enquiry=grooms-room">Enquire to book</Link>
            </Button>
          </>
        ) : (
          <Button variant="outline" size="default" className="w-full" asChild>
            <a href="#online-booking">Check Availability</a>
          </Button>
        )}
      </div>
    </div>
  );
}

// Declare the custom element for TypeScript
declare global {
  namespace JSX {
    interface IntrinsicElements {
      'rr-resnova': React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement> & {
        'widget-id': string;
        'api-url': string;
      }, HTMLElement>;
    }
  }
}

const Rooms = () => {
  // ResNova widget diagnostics for debugging international booking issues
  useEffect(() => {
    console.log('[ResNova Diagnostics] Page loaded, checking widget status...');
    
    // Check if ResNova script is loaded
    const scripts = Array.from(document.querySelectorAll('script'));
    const resnovaScript = scripts.find(s => s.src?.includes('resnova.resrequest.com'));
    console.log('[ResNova Diagnostics] Widget script detected:', !!resnovaScript);
    
    // Check if custom element is defined
    if (typeof window !== 'undefined' && window.customElements) {
      window.customElements.whenDefined('rr-resnova')
        .then(() => {
          console.log('[ResNova Diagnostics] Custom element <rr-resnova> defined successfully');
        })
        .catch(() => {
          console.warn('[ResNova Diagnostics] Custom element <rr-resnova> not defined');
        });
    }
    
    // Check widget render status after 5 seconds
    const renderCheck = setTimeout(() => {
      const widget = document.querySelector('rr-resnova');
      const hasContent = widget && widget.shadowRoot?.childElementCount > 0;
      console.log('[ResNova Diagnostics] Widget render check (5s):', {
        widgetFound: !!widget,
        hasContent: hasContent,
        timestamp: new Date().toISOString(),
        userAgent: navigator.userAgent,
        timezone: Intl.DateTimeFormat().resolvedOptions().timeZone
      });
    }, 5000);
    
    return () => clearTimeout(renderCheck);
  }, []);

  // Rewrite ResNova widget unavailability message to be guest-friendly
  useEffect(() => {
    const ORIGINAL_TEXT = "Required rooms are not available for these dates. Please change your dates to continue";
    const ORIGINAL_PARTIAL = "Required rooms are not available";
    const REPLACEMENT_TEXT = "Room added to your basket";

    const replaceInNode = (root: Node) => {
      const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
      let node: Node | null;
      while ((node = walker.nextNode())) {
        const textNode = node as Text;
        if (textNode.nodeValue && textNode.nodeValue.includes(ORIGINAL_PARTIAL)) {
          textNode.nodeValue = textNode.nodeValue
            .replace(ORIGINAL_TEXT, REPLACEMENT_TEXT)
            .replace(ORIGINAL_PARTIAL + ".", REPLACEMENT_TEXT)
            .replace(ORIGINAL_PARTIAL, REPLACEMENT_TEXT);
        }
      }
    };

    let observer: MutationObserver | null = null;
    let intervalId: number | null = null;

    const attachObserver = (root: ShadowRoot | HTMLElement) => {
      replaceInNode(root);
      observer = new MutationObserver((mutations) => {
        for (const m of mutations) {
          m.addedNodes.forEach((n) => replaceInNode(n));
          if (m.type === "characterData" && m.target.nodeValue?.includes(ORIGINAL_PARTIAL)) {
            (m.target as Text).nodeValue = m.target.nodeValue
              .replace(ORIGINAL_TEXT, REPLACEMENT_TEXT)
              .replace(ORIGINAL_PARTIAL + ".", REPLACEMENT_TEXT)
              .replace(ORIGINAL_PARTIAL, REPLACEMENT_TEXT);
          }
        }
      });
      observer.observe(root, { childList: true, subtree: true, characterData: true });
    };

    const tryAttach = () => {
      const widget = document.querySelector("rr-resnova") as HTMLElement | null;
      if (widget?.shadowRoot) {
        attachObserver(widget.shadowRoot);
        return true;
      }
      return false;
    };

    if (!tryAttach()) {
      intervalId = window.setInterval(() => {
        if (tryAttach() && intervalId !== null) {
          clearInterval(intervalId);
          intervalId = null;
        }
      }, 500);
    }

    return () => {
      observer?.disconnect();
      if (intervalId !== null) clearInterval(intervalId);
    };
  }, []);

  // Turn Room 5 (Groom's Room) inside the ResNova widget into an enquiry card
  useEffect(() => {
    const GROOMS_ROOM_PATTERN = /\bRoom 5\b|groom'?s room/i;
    const STYLE_ID = "alo-grooms-style";
    const MODAL_FIX_ID = "alo-modal-fix";
    const MODAL_FIX_CSS = `
div.absolute.inset-0.overflow-auto.z-200 {
  position: fixed !important;
  top: 0 !important; left: 0 !important; right: 0 !important; bottom: 0 !important;
  width: 100% !important;
  height: 100% !important;
  overscroll-behavior: contain;
}
`;
    const GROOMS_CSS = `
.alo-grooms-enquiry div.block.max-h-full > div.flex.items-center.gap-3,
.alo-grooms-enquiry div.block.max-h-full > div.pt-4,
.alo-grooms-enquiry div.block.max-h-full > button.secondary-button,
.alo-grooms-enquiry div.block.max-h-full > div.justify-end { display: none !important; }
.alo-grooms-box { margin-top: 16px; padding: 14px 16px; border-radius: 8px; background: #e9e6dc; color: #28271B; font-size: 15px; font-weight: 500; line-height: 1.45; text-align: left; }
.alo-grooms-box a { display: inline-block; margin-top: 12px; padding: 10px 18px; border-radius: 6px; background: #616B5A; color: #fff; text-decoration: none; font-weight: 600; }
.alo-grooms-box a:hover { background: #28271B; }
`;

    const transformGroomsRoom = (root: ShadowRoot) => {
      if (!root.getElementById(STYLE_ID)) {
        const style = document.createElement("style");
        style.id = STYLE_ID;
        style.textContent = GROOMS_CSS;
        root.appendChild(style);
      }

      if (!root.getElementById(MODAL_FIX_ID)) {
        const modalStyle = document.createElement("style");
        modalStyle.id = MODAL_FIX_ID;
        modalStyle.textContent = MODAL_FIX_CSS;
        root.appendChild(modalStyle);
      }

      const suites = root.querySelectorAll<HTMLElement>(".suite-info");
      suites.forEach((card) => {
        const heading = card.querySelector("h3");
        const labelText = heading ? heading.textContent || "" : card.textContent || "";
        if (!GROOMS_ROOM_PATTERN.test(labelText)) return;

        card.classList.add("alo-grooms-enquiry");
        card.style.removeProperty("display");

        card.querySelectorAll<HTMLButtonElement>("button").forEach((btn) => {
          const text = (btn.textContent || "").trim();
          if (text === "Add to booking" || text === "Add room") {
            btn.style.display = "none";
          }
        });

        if (!card.querySelector(".alo-grooms-box")) {
          const box = document.createElement("div");
          box.className = "alo-grooms-box";

          const copy = document.createElement("div");
          copy.textContent =
            "Please contact our reservations team directly to book the Groom's Room. The Groom's Room is not included in Goedgeleven wedding packages and must be booked separately through Aló Accommodation.";
          box.appendChild(copy);

          const link = document.createElement("a");
          link.href = "/contact?enquiry=grooms-room";
          link.textContent = "Enquire to book";
          box.appendChild(link);

          const container = card.querySelector("div.block.max-h-full") ?? card;
          container.appendChild(box);
        }
      });
    };

    let observer: MutationObserver | null = null;
    let intervalId: number | null = null;

    const tryAttach = () => {
      const widget = document.querySelector("rr-resnova") as HTMLElement | null;
      if (widget?.shadowRoot) {
        const shadowRoot = widget.shadowRoot;
        transformGroomsRoom(shadowRoot);
        observer = new MutationObserver(() => {
          transformGroomsRoom(shadowRoot);
        });
        observer.observe(shadowRoot, { childList: true, subtree: true });
        return true;
      }
      return false;
    };

    if (!tryAttach()) {
      intervalId = window.setInterval(() => {
        if (tryAttach() && intervalId !== null) {
          clearInterval(intervalId);
          intervalId = null;
        }
      }, 500);
    }

    return () => {
      observer?.disconnect();
      if (intervalId !== null) clearInterval(intervalId);
    };
  }, []);

  return (
    <main className="min-h-screen">
      <Helmet>
        <title>Our Rooms | Aló Accommodation</title>
        <meta name="description" content="Explore 11 beautifully appointed rooms at Aló Accommodation. Each room offers comfort, scenic views, and a peaceful farm setting in Durbanville." />
        <link rel="canonical" href="https://aloaccommodation.com/rooms" />
        <meta property="og:title" content="Our Rooms | Aló Accommodation" />
        <meta property="og:description" content="Explore 11 beautifully appointed rooms at Aló Accommodation in Durbanville." />
        <meta property="og:url" content="https://aloaccommodation.com/rooms" />
      </Helmet>
      <Navbar />

      {/* SECTION 1 — HERO */}
      <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${roomPreview})` }}
        />
        <div className="hero-overlay" />
        
        <div className="relative z-10 container text-center px-4">
          <h1 className="font-heading text-5xl md:text-6xl lg:text-7xl text-primary-foreground mb-4 hero-text-shadow">
            Our Rooms
          </h1>
          <p className="font-body text-primary-foreground text-xl md:text-2xl mb-10 tracking-wide hero-text-shadow">
            Comfort, tranquility, and a peaceful farm setting.
          </p>
          <Button variant="hero" size="lg" asChild>
            <a href="#online-booking">Check Availability</a>
          </Button>
        </div>
      </section>

      {/* SECTION 2 — QUICK INFO ROW */}
      <section className="section-spacing section-beige" id="booking">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20 max-w-5xl mx-auto mb-16">
            {/* Booking Policies */}
            <div className="text-center md:text-left">
              <h2 className="font-heading text-2xl text-foreground mb-6">
                Booking Policies
              </h2>
              <ul className="font-body text-muted-foreground space-y-3">
                <li className="flex items-center gap-3 justify-center md:justify-start">
                  <span className="w-2 h-2 rounded-full bg-primary/50" />
                  100% payment upon booking
                </li>
                <li className="flex items-center gap-3 justify-center md:justify-start">
                  <span className="w-2 h-2 rounded-full bg-primary/50" />
                  All rooms check-in at 14:00
                </li>
                <li className="flex items-center gap-3 justify-center md:justify-start">
                  <span className="w-2 h-2 rounded-full bg-primary/50" />
                  Early or late check-in only by prior arrangement
                </li>
                <li className="flex items-center gap-3 justify-center md:justify-start">
                  <span className="w-2 h-2 rounded-full bg-primary/50" />
                  Check-out: 10:00
                </li>
                <li className="flex items-center gap-3 justify-center md:justify-start">
                  <span className="w-2 h-2 rounded-full bg-primary/50" />
                  Early or late check-out only by prior arrangement
                </li>
              </ul>
            </div>
            
            {/* What's Included */}
            <div className="text-center md:text-left">
              <h2 className="font-heading text-2xl text-foreground mb-6">
                What's Included
              </h2>
              <div className="grid grid-cols-2 gap-3">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Wifi size={16} className="text-primary" strokeWidth={1.5} />
                  <span className="text-sm">Free WiFi</span>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Car size={16} className="text-primary" strokeWidth={1.5} />
                  <span className="text-sm">Free Parking</span>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Bed size={16} className="text-primary" strokeWidth={1.5} />
                  <span className="text-sm">Fresh Linen & Towels</span>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Coffee size={16} className="text-primary" strokeWidth={1.5} />
                  <span className="text-sm">Tea & Coffee</span>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Refrigerator size={16} className="text-primary" strokeWidth={1.5} />
                  <span className="text-sm">Kitchenette</span>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Bath size={16} className="text-primary" strokeWidth={1.5} />
                  <span className="text-sm">Private Bathroom</span>
                </div>
              </div>
            </div>
          </div>
          
          {/* Centered CTA & Booking Widget */}
          <div className="text-center">
            {/* Same-day / next-day arrival notice */}
            <div className="max-w-4xl mx-auto mb-6 bg-accent/15 border border-accent/30 rounded-xl p-6 text-left">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-accent/25 flex items-center justify-center flex-shrink-0">
                  <Phone size={18} strokeWidth={1.5} className="text-foreground" />
                </div>
                <div>
                  <h4 className="font-heading text-lg text-foreground mb-2">
                    Booking for today or tomorrow?
                  </h4>
                  <p className="font-body text-muted-foreground text-sm leading-relaxed">
                    Please contact us on{" "}
                    <a
                      href="tel:+27845063119"
                      className="text-primary hover:text-accent transition-colors font-medium whitespace-nowrap"
                    >
                      +27 84 506 3119
                    </a>{" "}
                    after completing your booking so that we can prepare for your arrival.
                  </p>
                  <p className="font-body text-muted-foreground text-sm mt-2">
                    Office hours: Monday to Friday, 08:00–17:00.
                  </p>
                </div>
              </div>
            </div>

            {/* Payment fraud warning */}
            <div className="max-w-4xl mx-auto mb-6 bg-secondary/60 border border-border rounded-xl p-5 text-left">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center flex-shrink-0">
                  <ShieldAlert size={18} strokeWidth={1.5} className="text-foreground" />
                </div>
                <p className="font-body text-muted-foreground text-sm leading-relaxed pt-1">
                  <strong className="font-semibold text-foreground">Beware of payment fraud:</strong>{" "}
                  Aló will never notify a change of banking details by email alone. Please verify any change by calling us on{" "}
                  <a
                    href="tel:+27845063119"
                    className="text-primary hover:text-accent transition-colors font-medium whitespace-nowrap"
                  >
                    +27 84 506 3119
                  </a>{" "}
                  before paying.
                </p>
              </div>
            </div>

            {/* ResNova Booking Widget Placeholder */}

            <div id="online-booking" className="max-w-4xl mx-auto bg-background rounded-xl p-4 md:p-8 shadow-card scroll-mt-28">
              <h3 className="font-heading text-xl text-foreground mb-2">Online Booking</h3>
              <p className="font-body text-xs sm:text-sm text-muted-foreground mb-2">
                By booking you agree to our{" "}
                <Link to="/terms-and-conditions" className="text-primary underline underline-offset-2 hover:text-accent transition-colors">
                  Terms &amp; Conditions
                </Link>{" "}
                and{" "}
                <Link to="/house-rules" className="text-primary underline underline-offset-2 hover:text-accent transition-colors">
                  House Rules
                </Link>
                .
              </p>
              <div className="bg-secondary/60 rounded-lg p-4 font-body font-medium text-base md:text-lg text-foreground text-left mb-4">
                <p className="font-heading font-bold mb-1">Booking the Groom's Room?</p>
                <p className="mb-3">
                  The Groom's Room can't be booked online. Please contact our reservations team directly to book it. It is not included in Goedgeleven wedding packages and must be booked separately through Aló Accommodation.
                </p>
                <Button size="sm" asChild>
                  <Link to="/contact?enquiry=grooms-room">Enquire to book</Link>
                </Button>
              </div>
              <div className="min-h-[300px] flex items-center justify-center">
                <rr-resnova 
                  widget-id="a05ce6fd-8241-4d18-9979-555e57b0ebcc" 
                  api-url="https://resnova.resrequest.com/api/"
                />
              </div>
            </div>
            
            {/* Booking Fallback Contact Block */}
            <div className="max-w-4xl mx-auto mt-6 bg-secondary/50 rounded-xl p-6 border border-border">
              <h4 className="font-heading text-lg text-foreground mb-2">Having trouble booking?</h4>
              <p className="font-body text-muted-foreground text-sm mb-4">
                If the online booking isn't loading or you're experiencing issues, please contact us directly:
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a 
                  href="mailto:reservations@aloaccommodation.com" 
                  className="inline-flex items-center justify-center gap-2 text-primary hover:text-accent transition-colors font-body text-sm"
                >
                  <Mail size={16} strokeWidth={1.5} />
                  <span>reservations@aloaccommodation.com</span>
                </a>
                <a 
                  href="tel:+27845063119" 
                  className="inline-flex items-center justify-center gap-2 text-primary hover:text-accent transition-colors font-body text-sm"
                >
                  <Phone size={16} strokeWidth={1.5} />
                  <span>(+27) 84 506 3119</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Notice Banner - Mobile helper */}
      <div className="bg-primary/10 border-y border-primary/20 py-4 md:hidden">
        <div className="container">
          <a 
            href="#online-booking" 
            className="flex items-center justify-center gap-2 text-primary font-body text-sm font-medium"
          >
            <ArrowUp size={16} />
            <span>Use the booking calendar above to check availability</span>
          </a>
        </div>
      </div>

      {/* SECTION 3 — INTRO */}
      <section className="section-spacing section-white section-divider">
        <div className="container">
          <div className="text-center content-narrow">
            <span className="section-label">Browse Our Rooms</span>
            <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl text-foreground mb-8 leading-tight text-balance">
              Explore Our Accommodation
            </h2>
            <p className="font-body text-muted-foreground text-lg md:text-xl leading-relaxed mb-4">
              All rooms include en-suite bathrooms, comfortable bedding, and serene farm surroundings. 
              Each space has been carefully prepared to ensure a peaceful and memorable visit.
            </p>
            <p className="font-body text-primary text-base font-medium">
              To book, please use the booking calendar above or contact us directly.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 4 — ROOMS GRID */}
      <section className="pb-24 md:pb-32 section-white">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {rooms.map((room) => (
              <RoomCard key={room.name} {...room} />
            ))}
          </div>
        </div>
      </section>


      {/* SECTION 6 — FINAL CTA */}
      <section className="section-spacing section-white section-divider">
        <div className="container">
          <div className="text-center content-narrow">
            <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl text-foreground mb-6 text-balance">
              Ready to Book Your Stay?
            </h2>
            <p className="font-body text-muted-foreground text-lg md:text-xl leading-relaxed mb-10">
              Contact us to check availability and secure your stay at Aló Accommodation.
            </p>
            <Button 
              variant="default" 
              className="h-14 px-10 text-base" 
              asChild
            >
              <Link to="/contact">Contact Us</Link>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default Rooms;