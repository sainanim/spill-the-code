import Image from "next/image";
import type { Teacher } from "@/lib/about";

/** Photo beside name, subject and a one-line bio, in a bordered white card. */
const TeacherCard = ({ teacher }: { teacher: Teacher }) => (
  <article className="flex h-full items-center gap-4 rounded-2xl border-[3px] border-[var(--stc-navy)] bg-card p-3.5 text-card-foreground sm:gap-5 sm:p-5">
    {/* alt="": the name is the card's heading right beside it, so the photo
        adds nothing for screen readers. Square crop from portrait photos. */}
    <Image
      src={teacher.photo}
      alt=""
      width={112}
      height={112}
      sizes="(min-width: 640px) 112px, 80px"
      className="size-20 flex-none rounded-[10px] object-cover sm:size-28 sm:rounded-xl"
    />
    <div className="min-w-0">
      <h4 className="font-heading text-[1.1875rem] leading-tight font-extrabold sm:text-[1.375rem]">{teacher.name}</h4>
      <p className="mt-0.5 text-[0.8125rem] font-bold sm:mt-1 sm:text-sm">{teacher.subject}</p>
      <p className="mt-1 text-sm leading-snug sm:mt-2 sm:text-[0.9375rem]">{teacher.bio}</p>
    </div>
  </article>
);

export default TeacherCard;
