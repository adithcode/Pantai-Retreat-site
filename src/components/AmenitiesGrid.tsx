"use client";

import React from "react";
import { BedDouble, Car, Flame, Home, MapPin, Mic, Utensils, Waves, Wifi, type LucideIcon } from "lucide-react";

interface Amenity {
  icon: LucideIcon;
  title: string;
  description: string;
}

const amenities: Amenity[] = [
  {
    icon: BedDouble,
    title: "Four Bedrooms, Four Bathrooms",
    description: "Every bedroom is air-conditioned with its own attached bathroom. The three downstairs bedrooms are included for all groups. The upstairs suite is included for 10 or more guests, or on request for an extra charge."
  },
  {
    icon: Home,
    title: "A/C Event Hall",
    description: "An air-conditioned hall upstairs for up to 30 people, with a TV, sofa, dining table and podium. Included for groups of 10 or more, or on request for an extra charge."
  },
  {
    icon: Mic,
    title: "Karaoke & Music",
    description: "Karaoke with two wireless microphones and a large Bluetooth speaker. A refundable deposit applies for karaoke."
  },
  {
    icon: Waves,
    title: "Sea-View Balcony",
    description: "Sit back on the upstairs balcony with the palms and the sea in front of you. Open to every guest."
  },
  {
    icon: Flame,
    title: "Kitchen & BBQ",
    description: "Cook in the fully equipped kitchen at no extra cost, or use the barbecue. Charcoal may cost extra."
  },
  {
    icon: Utensils,
    title: "Home-Cooked Food",
    description: "Breakfast and Kerala meals can be ordered a day ahead. Food is paid for separately and is not part of the stay price."
  },
  {
    icon: MapPin,
    title: "Steps From the Beach",
    description: "Munakkal Beach is only 20 to 30 metres away. There is no lifeguard or pool, so please keep an eye on children."
  },
  {
    icon: Car,
    title: "Private Parking",
    description: "Space for four to five cars outside the villa. Minibuses and tempo travellers fit too."
  },
  {
    icon: Wifi,
    title: "Wi-Fi & Power Backup",
    description: "Wi-Fi on both floors, with an inverter and generator for power cuts."
  }
];

export default function AmenitiesGrid() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10 max-w-6xl mx-auto px-4">
      {amenities.map((item, index) => {
        const IconComponent = item.icon;
        return (
          <div
            key={index}
            className="pt-5 border-t border-sand-300 flex flex-col gap-2"
          >
            {/* Title with inline minimal icon */}
            <div className="flex items-center gap-2.5 text-ocean-900">
              <IconComponent className="w-4.5 h-4.5 text-gold-500 shrink-0" />
              <h3 className="text-lg font-serif font-semibold tracking-wide">
                {item.title}
              </h3>
            </div>

            {/* Description */}
            <p className="text-base text-ocean-800 font-medium leading-relaxed pl-7">
              {item.description}
            </p>
          </div>
        );
      })}
    </div>
  );
}
