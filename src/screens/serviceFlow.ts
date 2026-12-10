export type ServiceRequest = {
  description: string;
  service: string;
  address: string;
  photos: string[];
  timing: 'urgent' | 'scheduled';
  date: number | null;
};

export type Technician = {
  id: string;
  name: string;
  rating: number;
  reviews: number;
  price: number;
  arrival: number;
};

export type ServiceStatus =
  | 'open'
  | 'scheduled'
  | 'working'
  | 'finished'
  | 'paid'
  | 'cancelled';

export type ServiceReview = {
  rating: number;
  tags: string[];
  comment: string;
};

export type RequestRecord = ServiceRequest & {
  id: string;
  createdAt: number;
  status: ServiceStatus;
  selected: Technician | null;
  acceptedAt?: number;
  startedAt: number | null;
  finishedAt?: number;
  paidAt?: number;
  review?: ServiceReview;
};

export const OFFER_DELAY = 10000;
export const OFFER_DURATION = 60000;

export const DEMO_START_DELAY = 20000;
export const DEMO_WORK_DURATION = 30000;

export function getOfferExpiry(request: RequestRecord) {
  return request.createdAt + OFFER_DELAY + OFFER_DURATION;
}

export function getOffers(
  request: RequestRecord,
  now: number
): Technician[] {

  if (
    request.status !== 'open' ||
    now < request.createdAt + OFFER_DELAY ||
    now >= getOfferExpiry(request)
  ) {
    return [];
  }

  const arrival =
    request.date ?? request.createdAt + 3600000;

  return [
    {
      id: '1',
      name: 'Raúl Canché',
      rating: 4.9,
      reviews: 127,
      price: 650,
      arrival,
    },
    {
      id: '2',
      name: 'Luis Pech',
      rating: 4.8,
      reviews: 95,
      price: 750,
      arrival: arrival + 5400000,
    },
    {
      id: '3',
      name: 'Carlos Méndez',
      rating: 4.7,
      reviews: 82,
      price: 850,
      arrival: arrival + 10800000,
    },
  ];
}

export function advanceService(
  request: RequestRecord,
  now: number
): RequestRecord {

  let result = request;

  if (
    result.status === 'scheduled' &&
    result.acceptedAt !== undefined &&
    now >= result.acceptedAt + DEMO_START_DELAY
  ) {
    result = {
      ...result,
      status: 'working',
      startedAt: result.acceptedAt + DEMO_START_DELAY,
    };
  }

  if (
    result.status === 'working' &&
    result.startedAt !== null &&
    now >= result.startedAt + DEMO_WORK_DURATION
  ) {
    result = {
      ...result,
      status: 'finished',
      finishedAt: result.startedAt + DEMO_WORK_DURATION,
    };
  }

  return result;
}

export function formatDay(timestamp: number) {
  return new Date(timestamp).toLocaleDateString(
    'es-MX',
    {
      weekday: 'short',
      day: 'numeric',
      month: 'short',
    }
  );
}

export function formatTime(timestamp: number) {
  return new Date(timestamp).toLocaleTimeString(
    'es-MX',
    {
      hour: '2-digit',
      minute: '2-digit',
    }
  );
}

export function formatWeekday(timestamp: number) {
  return new Date(timestamp).toLocaleDateString(
    'es-MX',
    { weekday: 'long' }
  );
}

export function statusLabel(
  request: RequestRecord,
  now: number
) {
  switch (request.status) {
    case 'scheduled':
      return 'Agendado';

    case 'working':
      return 'En proceso';

    case 'finished':
      return 'Por pagar';

    case 'paid':
      return 'Pagado';

    case 'cancelled':
      return 'Cancelado';

    default:
      if (getOffers(request, now).length > 0) {
        return 'Con ofertas';
      }

      if (now >= getOfferExpiry(request)) {
        return 'Servicio activo';
      }

      return 'Esperando ofertas';
  }
}