import Image from "next/image";
import { commercialConfirmation, type Commodity } from "@/data/commodities";
import { EnquiryButton } from "./enquiry-button";
import { Icon } from "./icon";

export function CommodityCard({ commodity, catalogue = false }: { commodity: Commodity; catalogue?: boolean }) {
  const image = catalogue ? commodity.catalogueImage : commodity.image;
  return (
    <article className={`commodity-card${catalogue ? " catalogue-card" : ""}`}>
      {image && (
        <div className="photo commodity-photo">
          <Image src={image} alt={catalogue ? `Illustrative image of ${commodity.name.toLowerCase()}` : commodity.imageAlt ?? ""} fill
            sizes={catalogue ? "(max-width: 700px) 32vw, (max-width: 1050px) 22vw, 15vw" : "(max-width: 379px) 100vw, (max-width: 1023px) 50vw, 33vw"} />
        </div>
      )}
      <div className="card-content">
        <p className="commodity-category">{commodity.category}</p>
        <h3>{commodity.name}</h3>
        <p className="commodity-description">{commodity.shortDescription}</p>
        <p className="commodity-availability">{commodity.supplyAvailability}</p>
        <details className="card-details">
          <summary>View Details <Icon name="arrow" /></summary>
          <div className="card-detail-content">
            <p>{commodity.description}</p>
            <p><strong>Applications</strong> {commodity.industrialApplications.join(", ")}</p>
            <p>{commercialConfirmation}</p>
            <p>Full commodity details are being prepared.</p>
            <EnquiryButton className="button button-small button-outline-gold" icon="file" />
          </div>
        </details>
      </div>
    </article>
  );
}
