import Link from "next/link";
import { ServiceType } from "./page";
import DropService from "./drop";

type Props = {
    service: ServiceType

}
export default function CardService(props: Props) {
  return (
    <div className="w-full md:w-92 p-5 rounded shadow bg-sky-100">
      <div className="flex flex-wrap gap-x-7">
        <strong>{props.service.name}</strong>
        <div className="bg-sky-600 text-white rounded px-3 py-1 text-sm">
          Rp {props.service.price}
        </div>
      </div>
      <div className="flex justify-between items-center">
        <div className="bg-slate-100 text-slate-500 text-sm font-medium">
          Min.Usage: {props.service.min_usage}
        </div>
        <div className="bg-slate-100 text-slate-500 text-sm font-medium">
          Max.Usage: {props.service.max_usage}
        </div>
      </div>
      <div className="my-5 flex gap-2 items-center">
        <Link href={`/admin/Service/edit/${props.service.id}`}>
          <button type="button"
          className="bg-sky-500 text-white rounded px-3 py-1 text-sm">
            Edit
          </button>
        </Link>

        <DropService id={props.service.id}/>
      </div>
    </div>
  );
}