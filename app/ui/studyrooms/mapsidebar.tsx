'use client';

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronRight, PlusIcon, ChevronLeft, BookMarkedIcon } from "lucide-react";
import Search from "./searchstudyroom";
import { StudyRoomRaw } from "@/app/lib/definitions";
import StudyroomsViewer from "./studyroomsviewer";
import Link from "next/link";

export default function Sidebar(props: { 
    studyRooms: StudyRoomRaw[], 
    onSelectRoom: (room: StudyRoomRaw | null) => void,  
    selectedRoom: StudyRoomRaw | null,
  }) 
  {
  const { studyRooms, onSelectRoom, selectedRoom } = props;
  const [open, setOpen] = useState(true);
  const [showSaved, setShowSaved] = useState(false)

  // Blocca lo scroll del body e dell'html quando sidebar è aperta
  useEffect(() => {
    const html = document.documentElement;
    const body = document.body;

    if (open) {
      html.style.overflow = "hidden";
      body.style.overflow = "hidden";
    } else {
      html.style.overflow = "";
      body.style.overflow = "";
    }

    return () => {
      html.style.overflow = "";
      body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <div className="absolute top-0 left-0 w-[20%] p-4 z-[99] mb-8">
        <Search placeholder="Cerca per città..." />
      </div>

      {/* Sidebar */}
      <div className="overflow-y-auto">
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ duration: 0.4, ease: "easeInOut" }}
              className="fixed left-0 h-screen w-[25%] bg-gray-50 shadow-lg z-[98] p-4 flex flex-col"
            >

              {/* Pulsante chiusura */}
              <button
                onClick={() => setOpen(false)}
                className="self-end text-black p-2 rounded-4xl hover:bg-gray-200"
              >
                <X size={24} />
              </button>

              {/* Contenuto nella sidebar */}
              <div id='viewer' className="mt-2 mb-14 overflow-y-auto flex-1 text-black">
                <StudyroomsViewer studyrooms={studyRooms} onSelectRoom={onSelectRoom} selectedRoom={selectedRoom}/>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Bottone per aprire sidebar o azioni rapide */}
        <div
          className={`absolute top-1/2 left-8 -translate-y-1/2 flex flex-col gap-2 p-2 bg-white/80 rounded-xl z-[9999] transition-all duration-300 ${
            open
              ? "left-[25%] -translate-x-0" // quando aperta, sposta a destra della sidebar
              : "left-4 -translate-x-1/2"   // quando chiusa, lato sinistro
          }`}
        >
          {/* Bottone apri/chiudi sidebar */}
          <button
            onClick={() => setOpen(!open)}
            className="bg-blue-900 text-white p-2 rounded-4xl shadow hover:bg-blue-700"
          >
            {open ? <ChevronLeft size={32} /> : <ChevronRight size={32} />}
          </button>

          {/* Bottone crea */}
          <button id='crea' className="bg-blue-900 text-white p-2 rounded-4xl shadow hover:bg-blue-700">
            <Link href={`studyrooms/create`}>
              <PlusIcon size={32} />
            </Link>
          </button>

          <button 
            className="bg-blue-900 text-white p-2 rounded-4xl shadow hover:bg-blue-700"
            onClick={() => { setShowSaved(!showSaved); setOpen(true); }}
          >
            <BookMarkedIcon size={32} />
          </button>
        </div>
      </div>
    </>
  );
}
