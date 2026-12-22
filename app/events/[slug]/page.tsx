import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import EventDetail from "./EventDetail";
import { events, getEventBySlug } from "../data";

type EventPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return events.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: EventPageProps): Promise<Metadata> {
  const { slug } = await params;
  const event = getEventBySlug(slug);

  if (!event) {
    return { title: "Event not found | Tech Samprathi 2K27" };
  }

  return {
    title: `${event.title} | Tech Samprathi 2K27`,
    description: event.description,
  };
}

export default function EventPage({ params }: EventPageProps) {
  return (
    <Suspense
      fallback={
        <div className="event-loading" role="status">
          Loading event details...
        </div>
      }
    >
      <EventPageContent params={params} />
    </Suspense>
  );
}

async function EventPageContent({ params }: EventPageProps) {
  const { slug } = await params;
  const event = getEventBySlug(slug);

  if (!event) {
    notFound();
  }

  return <EventDetail event={event} />;
}
