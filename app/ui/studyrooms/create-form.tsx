'use client'

import Link from 'next/link';
import { useState } from 'react';

import { 
    FileTextIcon,
    BookIcon,
    PencilIcon,
    UploadIcon,
    X
 } from 'lucide-react';

import { createStudyRoom } from '@/app/lib/studyrooms/actions';

import { MapContainer, TileLayer, Marker, useMapEvents, Popup } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// Icona marker di default (puoi personalizzarla)
const customIcon = new L.Icon({
  iconUrl: '/icons/marker.png',
  iconRetinaUrl: '/icons/marker.png',
  iconSize: [30, 40],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowUrl: '',
});

export default function StudyroomForm(props: {authorId: string}) {

    const { authorId } = props;

    const [files, setFiles] = useState<File[]>([]);
    const [previews, setPreviews] = useState<string[]>([]);
    const [position, setPosition] = useState<{ lat: number; lng: number } | null>(null);

    function getUserPosition(){

        //Come ottenere la posizone attuale?

        return { lat: 40.851774, lng: 14.268124 }
    }

    // Componente per gestire il click sulla mappa
    function LocationMarker() {
        useMapEvents({
        click(e) {
            setPosition(e.latlng);
        },
        });

        return position === null ? null : (
        <Marker position={position} icon={customIcon}>
            <Popup>
            Lat: {position.lat.toFixed(5)} <br />
            Lng: {position.lng.toFixed(5)}
            </Popup>
        </Marker>
        );
    }

    const handleFilesChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const selectedFiles = event.target.files ? Array.from(event.target.files) : [];
        if (!selectedFiles.length) return;

        // Unisci ai file già presenti, ma max 5
        const combinedFiles = [...files, ...selectedFiles].slice(0, 5);

        // Aggiorna stato
        setFiles(combinedFiles);

        // Crea anteprime
        const urls = combinedFiles.map((file) => URL.createObjectURL(file));
        setPreviews(urls);

    };

    const removeImage = (index: number) => {
        const updatedFiles = files.filter((_, i) => i !== index);
        setFiles(updatedFiles);

        const updatedPreviews = previews.filter((_, i) => i !== index);
        setPreviews(updatedPreviews);
    };

    return (
        <div className="max-w-3xl mx-auto mt-10 bg-white rounded-lg shadow-md p-6">
            <form action={createStudyRoom}>
                <div className="rounded-md">

                    {/* Nascondo l'authorid */}
                    <input type="hidden" name="authorId" value={authorId!} />

                    <input type="hidden" name="lat" value={position ? position.lat : ''} />
                    <input type="hidden" name="lng" value={position ? position.lng : ''} />
                    
                    {/* Titolo */}
                    <div className="mb-4">
                        <label htmlFor="title" className="mb-2 block text-3xl text-gray-600 font-medium">
                        Nome aula studio
                        </label>
                        <div className="relative mt-2">
                        <input
                            id="name"
                            name="name"
                            type="text"
                            placeholder="Inserisci il titolo"
                            className="peer block w-full rounded-md border border-gray-200 py-2 pl-10 text-lg placeholder:text-gray-400 text-gray-600"
                            required
                        />
                        <FileTextIcon className="absolute left-3 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-gray-500" />
                        </div>
                    </div>

                    {/* Descrizione */}
                    <div className="mb-4">
                        <label htmlFor="description" className="mb-2 block text-xl text-gray-600 font-medium">
                        Descrizione
                        </label>
                        <div className="relative mt-2">
                        <textarea
                            id="description"
                            name="description"
                            rows={4}
                            placeholder="Scrivi una descrizione..."
                            className="peer block w-full rounded-md border border-gray-200 py-2 pl-10 pr-2 text-md placeholder:text-gray-400 text-gray-600 min-h-24 max-h-48"
                        />
                        <PencilIcon className="absolute left-3 top-4 h-[18px] w-[18px] text-gray-500" />
                        </div>
                    </div>

                    {/* Capacità */}
                    <div className="mb-4">
                        <div className="relative mt-2 text-black text-md">
                            <label className='mr-2'>
                                Capacità: 
                            </label>
                            <select required name="capacity" defaultValue="" className='border border-gray-100'>
                                <option value="" disabled>
                                    Seleziona un valore
                                </option>
                                {Array.from({ length: 5 }, (_, i) => (i + 1) * 10).map((num) => (
                                    <option key={num} value={num}>
                                    {num}
                                    </option>
                                ))}
                                <option value="50+">50+</option>
                                <option value="100+">100+</option>
                                <option value="200+">200+</option>
                            </select>
                            <UploadIcon className="absolute right-3 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-gray-500" />
                        </div>
                    </div>

                    {/* Location */}
                    <div className="mb-4">
                        <label htmlFor="description" className="mb-2 block text-xl text-gray-600 font-medium">
                            Informazioni addizionali sull'ubicazione
                        </label>
                        <div className="relative mt-2">
                        <input
                            id="location"
                            name="location"
                            type='text'
                            placeholder="Primo piano, dopo la macchinetta del cafè a destra..."
                            className="peer block w-full rounded-md border border-gray-200 py-2 pl-10 pr-2 text-md placeholder:text-gray-400 text-gray-600"
                        />
                        <PencilIcon className="absolute left-3 top-4 h-[18px] w-[18px] text-gray-500" />
                        </div>
                    </div>

                    <div style={{ height: '500px', width: '100%' }}>
                        <MapContainer center={getUserPosition()} zoom={13} style={{ height: '100%', width: '100%' }}>
                            <TileLayer
                            attribution="&copy; OpenStreetMap contributors"
                            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                            />
                            <LocationMarker />
                        </MapContainer>
                    </div>

                    {/* File */}
                    <div className="mb-4">
                        <label
                            htmlFor="file"
                            className="mb-2 block text-xl text-gray-600 font-medium"
                            >
                            Carica fino a 5 immagini
                        </label>
                        <div className="relative mt-2">
                            <input
                                required
                                id="img"
                                name="img"
                                type="file"
                                accept="image/*,.heic,.heif"
                                multiple
                                onChange={handleFilesChange}
                                className="block w-full text-white rounded-md border border-gray-200 py-2 pl-3 text-sm text-gray-600 file:mr-4 file:rounded-md file:border-0 file:bg-blue-900 file:px-4 file:py-2 file:text-sm file:font-semibold file:text-white hover:file:bg-blue-700"
                            />
                            <UploadIcon className="absolute right-3 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-gray-500" />
                        </div>
                        <div className='text-black'>
                        {files.length === 0 && 'Nessun file selezionato'}
                        {files.length === 1 && '1 file selezionato'}
                        {files.length > 1 && `${files.length} file selezionati`}
                    </div>

                    {previews.length > 0 && (
                        <div className="mt-4 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
                            {previews.map((src, index) => (
                                <div key={index} className="relative">
                                    <img
                                        src={src}
                                        alt={`Anteprima ${index + 1}`}
                                        className="w-full h-32 object-cover rounded-md border border-gray-300"
                                    />
                                    <button
                                        type="button"
                                        onClick={() => removeImage(index)}
                                        className="absolute top-1 right-1 bg-red-500 text-white rounded-full p-1 text-xs hover:bg-red-600"
                                    >
                                        <X size={14} />
                                    </button>
                                </div>
                            ))}
                        </div>
                    )}
                    </div>

                </div>


                {position && (
                    <>
                        <input type="hidden" name="lat" value={Number(position.lat)} required/>
                        <input type="hidden" name="lng" value={Number(position.lng)} required/>
                        <h1>{position.lng}{position.lat}</h1>
                    </>
                )}
                {/* Bottoni */}
                <div className="mt-6 flex justify-end gap-4">
                    <Link
                        href="/notes"
                        className="flex h-10 items-center rounded-lg bg-gray-100 px-4 text-sm font-medium text-gray-600 transition-colors hover:bg-gray-200"
                    >
                        Annulla
                    </Link>
                    <button
                        type="submit"
                        className="bg-blue-900 text-white px-4 py-2 rounded hover:bg-blue-700 text-sm font-medium"
                    >
                        Crea aula studio
                    </button>
                </div>
            </form>
        </div>
    );
}