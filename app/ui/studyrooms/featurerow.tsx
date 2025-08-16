import { InfoIcon } from "lucide-react";
import { StudyRoomFeatures } from "@/app/lib/definitions";
import Image from "next/image";

export default function FeaturesRow(props: { features: StudyRoomFeatures }) {
  const { features } = props;

  //const features = JSON.parse(featuresList);

  const renderBool = (val: boolean) => (val ? "✅" : "❌");

  // Lista di feature come stringa da visualizzare
  const featureList = [
    { label: "Wifi", value: renderBool(features.wifi) },
    { label: "Stampanti", value: renderBool(features.printers) },
    { label: "Tavoli", value: `${features.tableQuality}/5` },
    { label: "Sedie", value: `${features.chairQuality}/5` },
    { label: "Prese", value: renderBool(features.outlets) },
    { label: "Silenzio", value: `${features.quietness}/5` },
    { label: "Capacità", value: features.capacity },
    { label: "Vicino bar", value: renderBool(features.closeToBars) },
    { label: "Vicino WC", value: renderBool(features.closeToWC) },
    { label: "AC", value: renderBool(features.AC) },
    { label: "Finestre", value: renderBool(features.windows) },
    { label: "Accessibile PMR", value: renderBool(features.pmr) },
    { label: "Lavagna", value: renderBool(features.whiteboard) },
    { label: "Distributore", value: renderBool(features.vendingmachine) },
  ];

  return (
    <div className="flex gap-4 border-blue-900 border-t-4 border-b-4 bg-gray-50">
      {/* Icona info a sinistra */}
      <Image
        src='/icons/info-icon.png'
        alt="lebron"
        width={64}
        height={64}
        className="w-16 h-full text-blue-600 flex-shrink-0"></Image>

      {/* Grid features 3 a 3 */}
      <div className="grid grid-cols-5 gap-2 p-4 flex-1">
        {featureList.map((feat, i) => (
          <div key={i} className="text-lg text-black">
            <span className="font-semibold">{feat.label}:</span> {feat.value}
          </div>
        ))}
      </div>
    </div>
  );
}
