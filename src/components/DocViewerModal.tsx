import React, { useState, useEffect } from 'react';
import { X, ZoomIn, ZoomOut, Search, ChevronLeft, ChevronRight, FileDown, BookOpen, Printer, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { jsPDF } from 'jspdf';

interface DocViewerModalProps {
  id: string | null;
  title: string | null;
  onClose: () => void;
}

export default function DocViewerModal({ id, title, onClose }: DocViewerModalProps) {
  // Sections and details depend on which card was selected
  const sections: { [key: string]: { [sectionKey: string]: { label: string; text: string } } } = {
    'user-manual': {
      p1: { label: '1. Introduction & Specs', text: 'Welcome to your Haier Inverter Air Conditioner. This manual provides installation details and operational instructions for models: HSU-12HNS, HSU-18HNS, HSU-24HNS. Key specifications include Dual-Rotor Compressor, PM2.5 Microfiltration, and Intelligent Inverter PCB with 10-year warranty cover. Designed for high efficiency and minimal ambient sound output.' },
      p2: { label: '2. Safety Guard Rules', text: 'Always connect to an exclusive circuit breaker matching your rating (16A / 25A). Do not spray water directly onto the indoor console. Turn off power immediately if you observe burning smells or abnormal noise. Ensure the drainage pipe is sloped downwards at minimum 15 degrees.' },
      p3: { label: '3. Remote Controller Guide', text: 'Learn the layout of your Haier Remote. Use the "TURBO" button for instant cooling in 30 seconds. The "ECO" button optimizes power consumption. The "HEALTH" button toggles the built-in UV Sterilization module if equipped, and "SLEEP" adjusts temperature automatically during the night to conserve energy.' },
      p4: { label: '4. WiFi Smart Setup', text: 'To bind your AC, power on the device using the main switch. On the remote, press COOL and WIND simultaneously for 5s. The AC will beep twice and the display will show "CF". Open HaiSmart, search for your AC model and input your home router security credentials.' },
      p5: { label: '5. Operating Modes', text: 'Understand your AC\'s operating modes. COOL mode provides rapid cooling down to 16°C. DRY mode dehumidifies the room on humid days. HEAT mode is available on hot-and-cold models. FAN mode circulates air without compressor activity, and AUTO mode self-regulates fan speed based on room temperature.' },
      p6: { label: '6. Self-Clean Technology', text: 'Haier\'s Self-Clean technology freezes the evaporator using moisture from the air, then melts and washes away dust and bacteria. Press the "SELF CLEAN" button on your remote. The process takes 21 minutes, during which the AC display will show "CL".' },
      p7: { label: '7. Troubleshooting Codes', text: 'E7: Communication error between indoor and outdoor units. Check terminal wires. F1: Compressor IPM module protection. E14: Indoor fan motor fault. E1: Room temperature sensor error. If you observe E7, restart main power breaker for 30s.' },
      p8: { label: '8. Warranty & Assistance', text: 'For prompt support or spare parts replacement, contact the Haier support helpline. Always provide your purchase receipt, model name, and the serial number found on the indoor unit\'s side sticker. Keep air filter clean to avoid warranty invalidation.' },
    },
    'e-waste': {
      p1: { label: '1. Recycling Mission', text: 'Haier is deeply committed to ecological sustainability. This document details our compliant E-Waste Management framework under the national environment protection standards. Old electronics contain hazardous chemicals which must be dismantled responsibly.' },
      p2: { label: '2. Hazardous Substance Control', text: 'Air conditioners contain components like PCBs, capacitors, and chemical refrigerants. If disposed of in open landfills, they release heavy metals such as lead, cadmium, and mercury into the soil, causing irreversible groundwater contamination and ecosystem damage.' },
      p3: { label: '3. Safe Disposal Clauses', text: 'Do not dispose of your old AC, compressors, or batteries in regular household trash bins. Do not dismantle the copper coils or compressors yourself, as refrigerant leakage (R32 / R410A) can harm the ozone layer and carry global warming potential.' },
      p4: { label: '4. Collection Centers', text: 'We have registered 200+ localized recycling bins. Call our toll-free recycling helpline at 1800-102-9999 to schedule a free doorstep pickup. Our certified logistics partners will transport the appliance to authorized smelters.' },
      p5: { label: '5. Refund & Incentives', text: 'Under our Green Exchange offer, customers who hand over complete functional or non-functional old split ACs receive a cashback voucher worth up to $100 redeemable against any new smart Haier AC purchased within 6 months.' },
      p6: { label: '6. Regulatory Compliance', text: 'Haier complies fully with the government\'s E-Waste Management Rules. We publish annual environment impact reports detailing the volume of metal, plastic, and refrigerant safely recovered and processed through non-polluting technologies.' },
      p7: { label: '7. Role of the Consumer', text: 'Every consumer plays a critical role in environmental preservation. By choosing authorized recycler channels instead of local scrap dealers, you ensure that refrigerant gases are safely pumped out and re-bottled instead of being leaked into our atmosphere.' },
      p8: { label: '8. Corporate Responsibility', text: 'Our Extended Producer Responsibility (EPR) targets aim to achieve 100% recycling rate of all sold appliances by 2030. We invest in carbon-offset projects and clean-energy manufacturing lines to minimize our industrial footprint globally.' },
    },
    'installation-video': {
      p1: { label: '1. Video Script Flow', text: 'This interactive document acts as the structural script for our 3D AC installation guide. Follow the steps precisely to avoid warranty cancellation due to faulty layout or incorrect pipe configurations.' },
      p2: { label: '2. Structural Mounting', text: 'Ensure the indoor mounting plate is leveled using a spirit tool. Maintain 15cm overhead clearance from the ceiling and 10cm lateral clearance from wall corners to guarantee unrestricted intake air flow.' },
      p3: { label: '3. Copper Piping Prep', text: 'Insulate both liquid and gas lines separately with high-grade nitrile rubber sleeves. Avoid sharp bends that cause kink restrictions. Flare connections must be made using professional flaring tools with a torque wrench to prevent gas leaks.' },
      p4: { label: '4. Outdoor Condenser Rig', text: 'Outdoor condenser must be fixed on heavy rubber damper mounts to minimize resonance. Leave minimum 60cm front exhaust clearance and 30cm side airflow intake clearance. Check gas pressure with manifold gauge.' },
      p5: { label: '5. Drainage Hose Alignment', text: 'Run the condensate drain hose alongside the copper pipes. Ensure there are no upward loops or traps in the drain hose. The outlet must be positioned away from electrical switchboards and must allow free flow under gravity.' },
      p6: { label: '6. Gas Purging & Vacuum', text: 'Perform a full vacuum down to 30 microns using a dual-stage vacuum pump. Do not use refrigerants to purge air. Open the liquid and gas valve spindles using Allen key rods slowly to release gas into the circuits.' },
      p7: { label: '7. Leakage Testing', text: 'Apply nitrogen pressure of 350-400 PSI to the joints and monitor for 24 hours to verify absolute weld integrity. For quick checks, use soap bubble solutions on flare joints while the system is under test pressure.' },
      p8: { label: '8. Test Run Checklist', text: 'Power on the unit and measure the operating current using a clamp meter. Verify the temperature difference between room intake and louvers exhaust is at least 8°C. Confirm that the vertical and horizontal swing functions operate smoothly.' },
    },
    'warranty-info': {
      p1: { label: '1. Warranty Coverage', text: 'Haier Electronics guarantees high-quality workmanship. Your AC comes with 1 Year Comprehensive Warranty, 5 Years warranty on the PCB motherboard controller, and 10 Years warranty on the compressor motor.' },
      p2: { label: '2. Warranty Exclusions', text: 'This warranty does not cover: Damages caused by voltage surges (always use stabilizing equipment if voltage fluctuates beyond 150V-260V), natural disasters, third-party unauthorized repairs, or physical dents.' },
      p3: { label: '3. Warranty Registration', text: 'To validate your warranty, register your product within 30 days of purchase. Send an SMS with your details or upload your invoice copy on the Haier Smart App. Keep the original invoice safely as it acts as primary purchase proof.' },
      p4: { label: '4. Authorized Spares', text: 'Only genuine Haier spare parts are covered under the warranty policy. Replacing components like capacitors, fan motors, or PCBs with non-authorized aftermarket parts immediately nullifies all warranty benefits.' },
      p5: { label: '5. Gas Charging Terms', text: 'Free gas charging is provided under warranty only if a piping leak occurs due to manufacturing defects in the indoor coil or outdoor condenser within the first year. Leakages in external piping installed by third parties are not covered.' },
      p6: { label: '6. Preventive Maintenance', text: 'To maintain active warranty, you must clean the mesh air filters every 15 days. We recommend purchasing our authorized annual service packages to guarantee perfect cooling and extend operating lifespans.' },
      p7: { label: '7. Claiming Process', text: 'To register a claim, locate your physical warranty card or copy of invoice showing purchase date. Call 1800-102-9999 to register. A technician will visit your location within 24-48 business hours to verify and replace parts.' },
      p8: { label: '8. Arbitration & Disputes', text: 'All disputes or warranty claims are subject to the local corporate jurisdiction. Haier reserves the right of final evaluation of the damaged parts to identify signs of misuse, lightning strikes, or corrosion due to acid/salt air.' },
    },
    'customer-care': {
      p1: { label: '1. Support Directory', text: 'Haier customer relations provides multi-channel resolution platforms. We operate a 24/7 centralized toll-free support hub, automated WhatsApp support chats, and direct e-ticket logging.' },
      p2: { label: '2. Direct Call Lines', text: 'Central Toll-Free: 1800-102-9999 (Primary Helpline), WhatsApp Business Support: +91-855-304-9999. Escalation team email: head.service@haier.com for unresolved tickets.' },
      p3: { label: '3. WhatsApp Chatbot Support', text: 'Access quick support on WhatsApp. Simply text \'Hi\' to our support number. The automated virtual assistant can help schedule a service, check repair ticket status, view FAQs, and download user manuals instantly.' },
      p4: { label: '4. Registering Home Visit', text: 'Submit your 10-digit customer number, phone, pin code, and AC model name on our website. You will receive an SMS containing your Service Ticket ID (e.g. SR20260704-XXXX) and the assigned technician details.' },
      p5: { label: '5. Technician Protocols', text: 'Our certified service technicians carry authorized photo ID cards and follow strict cleanliness guidelines. They will provide a detailed digital service sheet detailing any repairs done or parts replaced during the visit.' },
      p6: { label: '6. Standard Service Charges', text: 'General cleaning and wet washing services are charged at standard regional rates after the first-year warranty. All official rates are listed on our support portal. Avoid paying any unofficial cash amounts to technicians.' },
      p7: { label: '7. Escalation Matrix', text: 'If your ticket is not resolved to satisfaction: Level 1: Region Service Supervisor, Level 2: Customer Care Head (head.service@haier.com), Level 3: National Service Director. We aim to close escalations in 24 hours.' },
      p8: { label: '8. Feedback & Quality Check', text: 'After service completion, you will receive an automated call or link to rate the technician\'s competence and overall experience. Your ratings help us improve our standards and maintain top customer satisfaction ratings.' },
    }
  };

  const [zoom, setZoom] = useState<number>(100);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [activeSection, setActiveSection] = useState<string>('p1');
  const [isDownloading, setIsDownloading] = useState<boolean>(false);
  const [downloadProgress, setDownloadProgress] = useState<number>(0);
  const [downloadDone, setDownloadDone] = useState<boolean>(false);

  useEffect(() => {
    if (id) {
      setCurrentPage(1);
      setActiveSection('p1');
      setSearchQuery('');
      setDownloadDone(false);
      setDownloadProgress(0);
    }
  }, [id]);

  useEffect(() => {
    if (id) {
      const activeDoc = sections[id] || sections['user-manual'];
      if (activeDoc) {
        const keys = Object.keys(activeDoc);
        const index = keys.indexOf(activeSection);
        if (index !== -1) {
          setCurrentPage(index + 1);
        }
      }
    }
  }, [activeSection, id]);

  if (!id || !title) return null;

  const handleZoomIn = () => setZoom((prev) => Math.min(prev + 10, 150));
  const handleZoomOut = () => setZoom((prev) => Math.max(prev - 10, 70));

  const handleDownload = () => {
    setIsDownloading(true);
    setDownloadProgress(10);
    setDownloadDone(false);

    setTimeout(() => {
      try {
        setDownloadProgress(30);
        const doc = new jsPDF();
        const activeDoc = sections[id || 'user-manual'] || sections['user-manual'];
        const sectionKeys = Object.keys(activeDoc);

        sectionKeys.forEach((secKey, index) => {
          if (index > 0) {
            doc.addPage();
          }

          const section = activeDoc[secKey];
          const pageNum = index + 1;

          // Page boundary design
          doc.setFillColor(248, 250, 252); // slate-50
          doc.rect(5, 5, 200, 287, 'S'); // thin outer frame

          // Progress update
          setDownloadProgress(Math.floor(30 + (index * 8.5)));

          if (pageNum === 1) {
            // COVER PAGE HEADER BANNER
            doc.setFillColor(0, 71, 187); // Haier Blue #0047BB
            doc.rect(5, 5, 200, 50, 'F');

            doc.setTextColor(255, 255, 255);
            doc.setFont('helvetica', 'bold');
            doc.setFontSize(22);
            doc.text('HAIER OFFICIAL LITERATURE', 15, 25);

            doc.setFont('helvetica', 'normal');
            doc.setFontSize(10);
            doc.text('Smart Support, Compliance & Environmental Guidelines', 15, 36);
            doc.text('Official Secure Document', 15, 42);

            // Stamp
            doc.setLineWidth(0.8);
            doc.setDrawColor(255, 255, 255);
            doc.rect(150, 15, 45, 12, 'S');
            doc.setFont('helvetica', 'bold');
            doc.setFontSize(8);
            doc.text('CERTIFIED COMPLIANT', 154, 23);
          } else {
            // RUNNING HEADER
            doc.setFillColor(0, 71, 187); // Haier Blue #0047BB
            doc.rect(5, 5, 200, 15, 'F');

            doc.setTextColor(255, 255, 255);
            doc.setFont('helvetica', 'bold');
            doc.setFontSize(10);
            doc.text('HAIER OFFICIAL SUPPORT DOCUMENT', 15, 14);

            doc.setFont('helvetica', 'normal');
            doc.setFontSize(8);
            doc.text('DOC_ID: ' + (id || 'manual').toUpperCase() + '_v4.1', 150, 14);
          }

          let textStartY = 40;
          if (pageNum === 1) {
            // Title & Meta
            doc.setTextColor(33, 37, 41);
            doc.setFont('helvetica', 'bold');
            doc.setFontSize(18);
            doc.text(title || 'Support Document', 15, 75);

            doc.setFont('helvetica', 'normal');
            doc.setFontSize(10);
            doc.setTextColor(100, 116, 139); // slate-500
            doc.text('Haier Smart Support Systems & Eco-Care Department', 15, 83);
            doc.text('Release Date: July 2026  |  Status: Officially Confirmed', 15, 89);

            doc.setLineWidth(0.5);
            doc.setDrawColor(203, 213, 225); // slate-300
            doc.line(15, 95, 195, 95);

            textStartY = 110;
          }

          // Section Header
          doc.setTextColor(0, 71, 187); // Haier Blue
          doc.setFont('helvetica', 'bold');
          doc.setFontSize(14);
          doc.text(section.label, 15, textStartY);

          // Section Text Body
          doc.setTextColor(51, 65, 85); // slate-700
          doc.setFont('helvetica', 'normal');
          doc.setFontSize(11);

          const textLines = doc.splitTextToSize(section.text, 175);
          doc.text(textLines, 15, textStartY + 10);

          // Add beautiful custom boilerplate text to pad out each of the 8 pages cleanly
          let fillText = '';
          if (pageNum === 1) {
            fillText = 'This document holds crucial compliance clauses, system operations, and maintenance procedures. Retain this manual or share it via official support networks. Ensure all installation protocols are carried out by certified engineers to avoid product malfunction or termination of your 10-year compressor warranty.';
          } else if (pageNum === 2) {
            fillText = 'Failure to follow proper safety precautions can result in electrical faults, thermal overload, or refrigerant leakage. Always ensure complete compliance with local electricity supply codes and regulatory acts. Ensure a minimum 30-ampere fuse is in place for heavy-load operations.';
          } else if (pageNum === 3) {
            fillText = 'All dimensions and specifications are subject to minor change due to product research and iterative engineering improvements. For real-time updates and interactive remote simulations, open the Haier Customer App or scan the official QR code located inside the main chassis cover.';
          } else if (pageNum === 4) {
            fillText = 'For stable smart functionality, verify your network operates on a 2.4 GHz band. Dynamic band steering on dual-band routers must have a separate SSID configured. Connection stability might degrade if signal strength is weaker than -70dBm at the unit location.';
          } else if (pageNum === 5) {
            fillText = 'Regular self-clean cycles keep the indoor heat exchanger pristine, preventing mold and reducing power consumption by up to 15%. Run the Self-Clean mode twice a month on high humidity days for optimal results.';
          } else if (pageNum === 6) {
            fillText = 'All piping modifications must be recorded on the official warranty book. Only R32 pure eco-refrigerant must be used for gas charging. Using low-grade alternative refrigerants will void internal circuit boards and compromise system cooling cycles.';
          } else if (pageNum === 7) {
            fillText = 'Diagnostic operations must be done with proper safety gloves and under high isolation levels. If error codes repeat more than three times, please isolate the power breaker immediately and submit an automated e-ticket via our customer care channels.';
          } else if (pageNum === 8) {
            fillText = 'Our dedication to quality and sustainability makes Haier a global leader in home climate solutions. This document is compiled under strict compliance with Environmental and Safety Quality Control standards, certified by Haier Corporate Eco-Care division.';
          }

          doc.setTextColor(100, 116, 139); // slate-500
          doc.setFont('helvetica', 'italic');
          doc.setFontSize(9.5);
          const fillLines = doc.splitTextToSize(fillText, 175);
          doc.text(fillLines, 15, textStartY + 45);

          // Page Footer (running footer)
          doc.setLineWidth(0.5);
          doc.setDrawColor(226, 232, 240); // slate-200
          doc.line(15, 275, 195, 275);

          doc.setTextColor(148, 163, 184); // slate-400
          doc.setFont('helvetica', 'normal');
          doc.setFontSize(8);
          doc.text('© 2026 Haier Support Services Co. - Confirmed Secure SSL Document', 15, 282);
          doc.text(`Page ${pageNum} of 8`, 170, 282);
        });

        setDownloadProgress(95);

        // Save PDF
        const fileName = `${(title || 'Document').replace(/[^a-z0-9]/gi, '_').toLowerCase()}.pdf`;
        doc.save(fileName);

        setDownloadProgress(100);
        setIsDownloading(false);
        setDownloadDone(true);
      } catch (err) {
        console.error('Failed to generate PDF', err);
        setIsDownloading(false);
      }
    }, 600);
  };

  const activeDoc = sections[id] || sections['user-manual'];
  const activeContent = activeDoc[activeSection] || activeDoc['p1'];

  // Highlight search queries (extremely cool client-side feature!)
  const renderHighlightedText = (text: string) => {
    if (!searchQuery) return text;
    const parts = text.split(new RegExp(`(${searchQuery})`, 'gi'));
    return (
      <span>
        {parts.map((part, i) =>
          part.toLowerCase() === searchQuery.toLowerCase() ? (
            <mark key={i} className="bg-amber-200 text-slate-900 rounded px-0.5 font-semibold">
              {part}
            </mark>
          ) : (
            part
          )
        )}
      </span>
    );
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.5 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm"
        />

        {/* Modal Panel */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 30 }}
          transition={{ type: 'spring', damping: 25, stiffness: 200 }}
          className="relative bg-slate-100 rounded-3xl w-full max-w-5xl h-[85vh] shadow-2xl overflow-hidden z-10 border border-slate-200 flex flex-col justify-between"
        >
          {/* TOP TOOLBAR: Viewport & Search controls */}
          <div className="bg-white border-b border-slate-200 px-4 sm:px-6 py-3.5 flex flex-col sm:flex-row items-center justify-between gap-4">
            
            {/* Title */}
            <div className="flex items-center space-x-2.5">
              <div className="w-9 h-9 rounded-xl bg-haier-blue/5 border border-haier-blue/10 flex items-center justify-center text-haier-blue">
                <BookOpen className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-slate-800 text-sm leading-tight">{title}</h3>
                <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Haier Official Literature (PDF)</span>
              </div>
            </div>

            {/* Quick Controls bar */}
            <div className="flex flex-wrap items-center gap-3 sm:gap-4">
              {/* Search */}
              <div className="relative">
                <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search in document..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-8 pr-3 py-1 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-700 focus:outline-none focus:border-haier-blue focus:bg-white w-[160px] transition-colors font-medium"
                />
                {searchQuery && (
                  <button onClick={() => setSearchQuery('')} className="absolute right-2 top-1/2 -translate-y-1/2 text-[10px] text-slate-400 font-bold hover:text-slate-600">
                    CLEAR
                  </button>
                )}
              </div>

              {/* Zoom sliders */}
              <div className="hidden sm:flex items-center space-x-1.5 border border-slate-200 rounded-lg p-0.5 bg-slate-50">
                <button onClick={handleZoomOut} className="p-1 hover:bg-white rounded transition-colors text-slate-500">
                  <ZoomOut className="w-4 h-4" />
                </button>
                <span className="text-[10px] font-bold text-slate-600 px-1 w-9 text-center">{zoom}%</span>
                <button onClick={handleZoomIn} className="p-1 hover:bg-white rounded transition-colors text-slate-500">
                  <ZoomIn className="w-4 h-4" />
                </button>
              </div>

              {/* Actions */}
              <div className="flex items-center space-x-2">
                <button onClick={() => window.print()} className="p-1.5 rounded-lg border border-slate-200 hover:bg-slate-50 text-slate-500 transition-colors">
                  <Printer className="w-4 h-4" />
                </button>
                
                {downloadDone ? (
                  <div className="flex items-center space-x-1 px-3 py-1.5 bg-emerald-50 border border-emerald-200 text-emerald-600 rounded-lg text-xs font-semibold">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Done</span>
                  </div>
                ) : isDownloading ? (
                  <div className="flex items-center space-x-2 px-3 py-1.5 bg-haier-blue-light text-haier-blue rounded-lg text-xs font-semibold">
                    <div className="w-3.5 h-3.5 rounded-full border-2 border-haier-blue border-t-transparent animate-spin" />
                    <span>{downloadProgress}%</span>
                  </div>
                ) : (
                  <button
                    onClick={handleDownload}
                    className="flex items-center space-x-1 px-3 py-1.5 bg-haier-blue text-white rounded-lg hover:bg-haier-blue-dark shadow-sm transition-colors text-xs font-semibold cursor-pointer"
                  >
                    <FileDown className="w-4 h-4" />
                    <span>Download</span>
                  </button>
                )}
              </div>

              {/* Close Button */}
              <button
                onClick={onClose}
                className="p-1.5 rounded-full hover:bg-slate-100 text-slate-400 hover:text-slate-600 transition-colors"
              >
                <X className="w-5.5 h-5.5" />
              </button>
            </div>
          </div>

          {/* MAIN GRID: Sidebar index left, actual content sheet right */}
          <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 overflow-hidden">
            
            {/* Left: Interactive Table of Contents sidebar (Col span 3) */}
            <div className="lg:col-span-3 bg-white border-r border-slate-200 p-4 overflow-y-auto hidden lg:flex flex-col space-y-4">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider px-2">Document Index</span>
              <div className="space-y-1.5">
                {Object.keys(activeDoc).map((secKey) => (
                  <button
                    key={secKey}
                    onClick={() => setActiveSection(secKey)}
                    className={`w-full text-left py-2 px-3 rounded-xl text-xs font-semibold transition-all duration-200 flex items-center space-x-2.5 ${
                      activeSection === secKey
                        ? 'bg-haier-blue text-white shadow-sm'
                        : 'text-slate-600 hover:bg-slate-50 hover:text-slate-800'
                    }`}
                  >
                    <div className={`w-1.5 h-1.5 rounded-full ${activeSection === secKey ? 'bg-white' : 'bg-slate-300'}`} />
                    <span>{activeDoc[secKey].label}</span>
                  </button>
                ))}
              </div>

              {/* Bottom Security Seals */}
              <div className="pt-8 mt-auto border-t border-slate-50 text-[10px] text-slate-400 space-y-1 leading-snug px-2">
                <p>🔒 SSL Sealed Official Document</p>
                <p>© Haier EcoCare Quality Control</p>
              </div>
            </div>

            {/* Right: Actual simulated paper layout (Col span 9) */}
            <div className="lg:col-span-9 p-6 sm:p-8 md:p-10 overflow-y-auto flex justify-center bg-slate-100 shadow-inner">
              
              {/* Paper representation sheet */}
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                key={activeSection}
                style={{ transform: `scale(${zoom / 100})`, transformOrigin: 'top center' }}
                className="bg-white border border-slate-200 rounded-2xl w-full max-w-2xl min-h-[480px] p-8 sm:p-12 shadow-md transition-all duration-300 relative flex flex-col justify-between"
              >
                {/* Header elements */}
                <div className="space-y-4 pb-6 border-b border-slate-100 flex justify-between items-start">
                  <div>
                    <span className="text-[9px] font-bold text-haier-blue uppercase tracking-widest bg-haier-blue-light px-2 py-0.5 rounded-full">
                      Section {activeSection.toUpperCase()}
                    </span>
                    <h4 className="text-base sm:text-lg font-bold text-slate-800 mt-2">
                      {activeContent.label}
                    </h4>
                  </div>
                  <span className="text-[10px] font-bold text-slate-400">PAGE {currentPage} OF 8</span>
                </div>

                {/* Main page content body */}
                <div className="flex-1 py-8 text-xs sm:text-sm text-slate-600 leading-relaxed font-medium space-y-4">
                  <p>{renderHighlightedText(activeContent.text)}</p>
                  
                  {/* Detailed supplementary paragraphs */}
                  <p className="text-[11px] text-slate-400 italic">
                    Note: The details rendered above correspond directly to regulatory requirements and compliance codes of the year 2026. For additional queries, refer to the adjacent customer care nodes.
                  </p>
                </div>

                {/* Paper Footer */}
                <div className="pt-6 border-t border-slate-100 flex items-center justify-between text-[10px] text-slate-400 font-semibold">
                  <span>SYSTEM_CODE: {id.toUpperCase()}_v4.1</span>
                  <span>Haier Electronics Corporate Co.</span>
                </div>
              </motion.div>
            </div>
          </div>

          {/* BOTTOM NAVIGATION: Mobile support to toggle sections, page stepping */}
          <div className="bg-white border-t border-slate-200 px-6 py-3.5 flex items-center justify-between">
            {/* Mobile index selector (Only visible on small devices) */}
            <div className="lg:hidden flex items-center space-x-1.5">
              <select
                value={activeSection}
                onChange={(e) => setActiveSection(e.target.value)}
                className="bg-slate-50 border border-slate-200 rounded-lg text-xs font-semibold px-2.5 py-1.5 text-slate-700 focus:outline-none"
              >
                {Object.keys(activeDoc).map((secKey) => (
                  <option key={secKey} value={secKey}>
                    {activeDoc[secKey].label}
                  </option>
                ))}
              </select>
            </div>

            {/* Pagination Controls */}
            <div className="flex items-center space-x-4 mx-auto lg:mr-0 lg:ml-auto">
              <button
                onClick={() => {
                  if (currentPage > 1) {
                    setCurrentPage((p) => p - 1);
                    // Step back section logically if possible
                    const keys = Object.keys(activeDoc);
                    const currIdx = keys.indexOf(activeSection);
                    if (currIdx > 0) setActiveSection(keys[currIdx - 1]);
                  }
                }}
                disabled={currentPage === 1}
                className="p-1.5 rounded-lg border border-slate-200 bg-white text-slate-500 hover:bg-slate-100 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>

              <span className="text-xs font-bold text-slate-600">PAGE {currentPage} OF 8</span>

              <button
                onClick={() => {
                  if (currentPage < 8) {
                    setCurrentPage((p) => p + 1);
                    // Step forward section logically if possible
                    const keys = Object.keys(activeDoc);
                    const currIdx = keys.indexOf(activeSection);
                    if (currIdx < keys.length - 1) setActiveSection(keys[currIdx + 1]);
                  }
                }}
                disabled={currentPage === 8}
                className="p-1.5 rounded-lg border border-slate-200 bg-white text-slate-500 hover:bg-slate-100 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
