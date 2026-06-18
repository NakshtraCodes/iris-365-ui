import React from "react";
import { MenuItem, CanteenOrder } from "../types";

interface CanteenProps {
  menuItems: MenuItem[];
  walletBalance: number;
  onUpdateWallet: (newBalance: number) => void;
  orders: CanteenOrder[];
  onAddOrder: (order: CanteenOrder) => void;
  onUpdateMenu: (items: MenuItem[]) => void;
  userRole: string;
  userEmail: string;
  theme: string;
}

export default function Canteen({ menuItems, walletBalance, onUpdateWallet, orders, onAddOrder, onUpdateMenu, userRole, userEmail, theme }: CanteenProps) {
  return (
    <div className="w-full relative rounded-lg overflow-hidden border border-white/10 shadow-[0_0_50px_rgba(13,0,32,0.4)]" id="canteen-module-panel" style={{ height: "82vh" }}>
      {/* Background radial gradient indicator matching canteen brand visual */}
      <div className="absolute inset-0 bg-radial from-[#0D0020] to-black -z-10" />
      
      {/* Elegant high-fidelity embedded sandbox dashboard */}
      <iframe 
        src={`/canteen.html?role=${encodeURIComponent(userRole)}&email=${encodeURIComponent(userEmail)}&theme=${encodeURIComponent(theme)}`} 
        className="w-full h-full border-0" 
        title="IRIS Canteen Dashboard"
        referrerPolicy="no-referrer"
      />
    </div>
  );
}
