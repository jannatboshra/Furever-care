import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { getTodayIso } from '../lib/format';
import { petHealthService } from '../services/petHealthService';
import { readStorage, STORAGE_KEYS, writeStorage } from '../services/storage';
import { NotificationItem } from '../types';

interface NotificationContextValue {
  notifications: NotificationItem[];
  unreadCount: number;
  refreshNotifications: () => Promise<void>;
  markAsRead: (id: string) => void;
  markAllRead: () => void;
}

const NotificationContext = createContext<NotificationContextValue | undefined>(undefined);

export function NotificationProvider({ children }: { children: React.ReactNode }) {
  const [rawItems, setRawItems] = useState<Omit<NotificationItem, 'read'>[]>([]);
  const [readIds, setReadIds] = useState<string[]>(() =>
    readStorage<string[]>(STORAGE_KEYS.READ_NOTIFICATIONS, [])
  );

  const refreshNotifications = useCallback(async () => {
    const [pets, vaccinations, appointments] = await Promise.all([
      petHealthService.getPets(),
      petHealthService.getVaccinations(),
      petHealthService.getAppointments(),
    ]);

    const today = getTodayIso();
    const petNameById = new Map(pets.map((p) => [p.id, p.name]));
    const generated: Omit<NotificationItem, 'read'>[] = [];

    vaccinations.forEach((v) => {
      if (v.completed) return;
      const petName = petNameById.get(v.petId) || 'Your pet';
      if (v.dueDate < today) {
        generated.push({
          id: `notif-vac-${v.id}`,
          title: `Missed Vaccine: ${v.vaccineName}`,
          message: `${petName}'s dose was due on ${v.dueDate}. Schedule a catch-up visit.`,
          type: 'overdue',
          date: v.dueDate,
          petId: v.petId,
          link: '/tools?tab=vaccinations',
        });
      } else {
        const diffDays = Math.ceil(
          (new Date(v.dueDate + 'T00:00:00').getTime() - new Date(today + 'T00:00:00').getTime()) /
            (1000 * 60 * 60 * 24)
        );
        if (diffDays <= 10) {
          generated.push({
            id: `notif-vac-${v.id}`,
            title: `Upcoming Vaccine: ${v.vaccineName}`,
            message: `${petName} is due in ${diffDays === 0 ? 'today' : `${diffDays} days`} (${v.dueDate}).`,
            type: 'upcoming',
            date: v.dueDate,
            petId: v.petId,
            link: '/tools?tab=vaccinations',
          });
        }
      }
    });

    appointments.forEach((a) => {
      if (a.date >= today) {
        const petName = petNameById.get(a.petId) || 'Your pet';
        const diffDays = Math.ceil(
          (new Date(a.date + 'T00:00:00').getTime() - new Date(today + 'T00:00:00').getTime()) /
            (1000 * 60 * 60 * 24)
        );
        if (diffDays <= 14) {
          generated.push({
            id: `notif-apt-${a.id}`,
            title: `Vet Visit: ${a.type}`,
            message: `${petName} with ${a.vetName} on ${a.date} at ${a.time}.`,
            type: 'appointment',
            date: a.date,
            petId: a.petId,
            link: '/tools?tab=appointments',
          });
        }
      }
    });

    generated.sort((a, b) => a.date.localeCompare(b.date));
    setRawItems(generated);
  }, []);

  useEffect(() => {
    refreshNotifications();
  }, [refreshNotifications]);

  const notifications = useMemo(
    () => rawItems.map((item) => ({ ...item, read: readIds.includes(item.id) })),
    [rawItems, readIds]
  );

  const unreadCount = useMemo(
    () => notifications.filter((n) => !n.read).length,
    [notifications]
  );

  const markAsRead = useCallback((id: string) => {
    setReadIds((prev) => {
      if (prev.includes(id)) return prev;
      const next = [...prev, id];
      writeStorage(STORAGE_KEYS.READ_NOTIFICATIONS, next);
      return next;
    });
  }, []);

  const markAllRead = useCallback(() => {
    const allIds = rawItems.map((r) => r.id);
    setReadIds(allIds);
    writeStorage(STORAGE_KEYS.READ_NOTIFICATIONS, allIds);
  }, [rawItems]);

  return (
    <NotificationContext.Provider
      value={{ notifications, unreadCount, refreshNotifications, markAsRead, markAllRead }}
    >
      {children}
    </NotificationContext.Provider>
  );
}

export function useNotifications() {
  const ctx = useContext(NotificationContext);
  if (!ctx) throw new Error('useNotifications must be used within NotificationProvider');
  return ctx;
}
