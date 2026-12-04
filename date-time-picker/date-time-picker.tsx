"use client";

import { format, Locale } from "date-fns";
import { bg } from "date-fns/locale/bg";
import { enUS } from "date-fns/locale/en-US";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { ScrollArea } from "@/components/ui/scroll-area";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useTranslations, useLocale } from "next-intl";
import { useMemo, useState } from "react";

export const locales: Record<string, Locale> = {
  bg: bg,
  en: enUS,
};

export interface DateTimePickerProps {
  value?: string;
  onSelect: (dateTimeISO: string) => void;
  hourRange?: {
    start: number;
    end: number;
  };
  minuteStep?: number;
}

export function DateTimePicker({
  value,
  onSelect,
  hourRange = { start: 8, end: 22 },
  minuteStep = 5,
}: DateTimePickerProps) {
  const locale = useLocale();

  const [initialDate, initialHour, initialMinute] = useMemo(() => {
    if (!value) return [new Date(), "00", "00"];
    const dateValue = new Date(value);
    const hours = dateValue.getHours().toString().padStart(2, "0");
    const minutes = dateValue.getMinutes().toString().padStart(2, "0");
    return [dateValue, hours, minutes];
  }, [value]);

  const [date, setDate] = useState<Date>(initialDate);
  const [hour, setHour] = useState<string>(initialHour || "00");
  const [minute, setMinute] = useState<string>(initialMinute || "00");
  const t = useTranslations("date-time-picker");
  const [activeTab, setActiveTab] = useState("date");

  const handleSelect = () => {
    const dateTimeString = `${format(date, "yyyy-MM-dd")}T${hour}:${minute}:00`;
    onSelect(new Date(dateTimeString).toISOString());
  };

  const onMinuteSelect = (minute: string) => {
    const dateTimeString = `${format(date, "yyyy-MM-dd")}T${hour}:${minute}:00`;
    onSelect(new Date(dateTimeString).toISOString());
    setMinute(minute);
  };

  const hours = useMemo(
    () =>
      Array.from({ length: hourRange.end - hourRange.start + 1 }, (_, i) =>
        (i + hourRange.start).toString().padStart(2, "0")
      ),
    [hourRange]
  );
  const minutes = useMemo(
    () =>
      Array.from({ length: 60 / minuteStep }, (_, i) =>
        (i * minuteStep).toString().padStart(2, "0")
      ),
    [minuteStep]
  );

  return (
    <div className="flex flex-col gap-2">
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full ">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="date">{t("date")}</TabsTrigger>
          <TabsTrigger value="time">{t("time")}</TabsTrigger>
        </TabsList>
        <TabsContent value="date" className="p-4">
          <Calendar
            mode="single"
            selected={date}
            onSelect={(date) => {
              if (!date) return;
              setDate(date);
              setActiveTab("time");
            }}
            initialFocus
            locale={locales[locale]}
          />
        </TabsContent>
        <TabsContent value="time" className="p-4">
          <div className="flex space-x-2 w-[248px]">
            <div className="flex-1">
              <div className="mb-1 text-sm font-medium text-center">
                {t("hour")}
              </div>
              <ScrollArea
                className="h-[200px] w-full rounded-md border"
                id="hours-scroll-area"
              >
                <div className="p-2">
                  {hours.map((h) => (
                    <div
                      key={h}
                      ref={
                        h === hour
                          ? (node) => {
                              if (node && activeTab === "time") {
                                node.scrollIntoView({
                                  block: "center",
                                  behavior: "smooth",
                                });
                              }
                            }
                          : undefined
                      }
                      className={cn(
                        "w-full rounded-md cursor-pointer  p-1 text-center font-semibold",
                        {
                          "bg-primary text-white": h === hour,
                          "hover:bg-gray-100": h !== hour,
                        }
                      )}
                      onClick={() => setHour(h)}
                    >
                      {h}
                    </div>
                  ))}
                </div>
              </ScrollArea>
            </div>
            <div className="flex-1">
              <div className="mb-1 text-sm text-center font-medium">
                {t("minute")}
              </div>
              <ScrollArea className="h-[200px] w-full rounded-md border">
                <div className="p-2">
                  {minutes.map((m) => (
                    <div
                      key={m}
                      ref={
                        m === minute
                          ? (node) => {
                              if (node && activeTab === "time") {
                                node.scrollIntoView({
                                  block: "center",
                                  behavior: "smooth",
                                });
                              }
                            }
                          : undefined
                      }
                      className={cn(
                        "w-full rounded-md cursor-pointer  p-1 text-center font-semibold",
                        {
                          "bg-primary text-white": m === minute,
                          "hover:bg-gray-100": m !== minute,
                        }
                      )}
                      onClick={() => onMinuteSelect(m)}
                    >
                      {m}
                    </div>
                  ))}
                </div>
              </ScrollArea>
            </div>
          </div>
        </TabsContent>
      </Tabs>
      <div className="p-4 border-t border-border space-y-2">
        <div className="text-sm font-medium text-center">
          {format(
            new Date(`${format(date, "yyyy-MM-dd")}T${hour}:${minute}`),
            "Pp",
            {
              locale: locales[locale],
            }
          )}
        </div>
        <Button
          type="button"
          onClick={handleSelect}
          className="w-full"
          disabled={!date}
        >
          {t("select")}
        </Button>
      </div>
    </div>
  );
}
