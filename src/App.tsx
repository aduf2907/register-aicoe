import * as React from "react";
import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { motion, AnimatePresence } from "framer-motion";
import {
  User,
  Building2,
  Phone,
  Calendar as CalendarIcon,
  Users,
  CheckCircle2,
  ChevronRight,
  Briefcase,
  Target,
  FileText,
  Lightbulb,
  Clock,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
  FormDescription,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Toaster } from "@/components/ui/sonner";
import { toast } from "sonner";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { format } from "date-fns";
import { id } from "date-fns/locale";
import { cn } from "@/lib/utils";

const formSchema = z.object({
  proposerName: z.string().min(2, { message: "Nama harus diisi." }),
  unit: z.string().min(2, { message: "Unit harus diisi." }),
  phone: z.string().min(10, { message: "Nomor Handphone minimal 10 digit." }),
  schedule: z
    .string()
    .min(5, { message: "Jadwal (hari, tgl, jam) harus diisi." }),
  participantCount: z
    .string()
    .min(1, { message: "Jumlah peserta harus diisi." }),
  visitType: z.enum(["Visitasi", "Lead", "External Partner"]),
  customerName: z.string().min(2, { message: "Nama Customer harus diisi." }),
  leadName: z.string().min(2, { message: "Nama Lead harus diisi." }),
  verticalSegment: z
    .string()
    .min(2, { message: "Vertical/Segment harus diisi." }),
  generalRequirement: z
    .string()
    .min(5, { message: "General Requirement harus diisi." }),
  specificUsecase: z
    .string()
    .min(5, { message: "Specific Usecase harus diisi." }),
});

type FormValues = z.infer<typeof formSchema>;

export default function App() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      proposerName: "",
      unit: "",
      phone: "",
      schedule: "",
      participantCount: "",
      visitType: "Visitasi",
      customerName: "",
      leadName: "",
      verticalSegment: "",
      generalRequirement: "",
      specificUsecase: "",
    },
  });

  const watchVisitType = form.watch("visitType");

  async function onSubmit(values: FormValues) {
    setIsLoading(true);
    try {
      const formattedPhone = values.phone.startsWith("0")
        ? "62" + values.phone.slice(1)
        : values.phone;

      const response = await fetch(
        "https://script.google.com/macros/s/AKfycbyjwZBWzW4-CTi_IslBKKstDMnxQchHYHNyzkhREZHG_DRl2abLqonOF4KVtlNZ7RNe8g/exec",
        {
          method: "POST",
          mode: "no-cors",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            proposerName: values.proposerName,
            unit: values.unit,
            phone: formattedPhone,
            schedule: values.schedule,
            participantCount: values.participantCount,
            visitType: values.visitType,
            customerName: values.customerName,
            leadName: values.leadName,
            verticalSegment: values.verticalSegment,
            generalRequirement: values.generalRequirement,
            specificUsecase: values.specificUsecase,
            // timestamp: new Date().toLocaleString("id-ID"),
          }),
        },
      );

      setIsSubmitted(true);
      toast.success("Registrasi berhasil!");
    } catch (error) {
      console.error("Error submitting form:", error);
      toast.error("Gagal terhubung ke server.");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-[#FDFDFD] font-sans text-[#1A1A1A] selection:bg-red-50">
      <Toaster position="top-center" />

      <main className="mx-auto max-w-6xl px-4 py-12 md:py-20">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.5fr]">
          {/* Left Side: Branding & Info */}
          <div className="space-y-8">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-telkom-red text-white shadow-lg shadow-red-200">
                <Target className="h-7 w-7" />
              </div>
              <div>
                <h1 className="font-poppins text-3xl font-bold tracking-tight text-telkom-red">
                  AI CoE
                </h1>
              </div>
            </div>

            <div className="space-y-4">
              <Badge className="bg-red-50 text-telkom-red hover:bg-red-100 border-none px-3 py-1 font-medium">
                Visitor Registration
              </Badge>
              <h2 className="font-poppins text-4xl font-extrabold leading-tight tracking-tight text-[#1A1A1A] md:text-5xl">
                AI Center of <br />
                <span className="text-telkom-red">Excellence</span>
              </h2>
              <p className="max-w-md text-lg text-[#495057]">
                Silakan lengkapi data di samping untuk mengajukan kunjungan ke
                AI Center of Excellence.
              </p>
            </div>

            <div className="space-y-6 pt-4">
              <div className="flex items-start gap-4">
                <div className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-red-50 text-telkom-red">
                  <CheckCircle2 className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-poppins font-semibold text-[#1A1A1A]">
                    Proses Cepat
                  </h3>
                  <p className="text-sm text-[#6C757D]">
                    Data langsung terhubung ke tim operasional kami.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-red-50 text-telkom-red">
                  <CheckCircle2 className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-poppins font-semibold text-[#1A1A1A]">
                    Terintegrasi
                  </h3>
                  <p className="text-sm text-[#6C757D]">
                    Sinkronisasi otomatis dengan Google Sheets tim.
                  </p>
                </div>
              </div>
            </div>

            {/* <div className="rounded-2xl bg-telkom-red p-8 text-white shadow-xl shadow-red-100">
              <div className="flex items-center gap-2 mb-4">
                <Info className="h-5 w-5 text-red-200" />
                <span className="text-sm font-medium text-red-100">
                  Informasi Penting
                </span>
              </div>
              <p className="text-sm leading-relaxed text-red-50">
                Pastikan jadwal yang diajukan telah dikonfirmasi secara internal
                sebelum mengisi formulir ini.
              </p>
            </div> */}
          </div>

          {/* Right Side: Form */}
          <div className="relative">
            <AnimatePresence mode="wait">
              {!isSubmitted ? (
                <motion.div
                  key="form"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="rounded-3xl border border-[#DEE2E6] bg-white p-8 shadow-sm md:p-10"
                >
                  <Form {...form}>
                    <form
                      onSubmit={form.handleSubmit(onSubmit)}
                      className="space-y-8"
                    >
                      {/* Section: Pengusul */}
                      <div className="space-y-6">
                        <div className="flex items-center gap-2 border-b border-[#F1F3F5] pb-2">
                          <User className="h-5 w-5 text-telkom-red" />
                          <h3 className="font-poppins font-bold text-[#1A1A1A]">
                            Pengusul
                          </h3>
                        </div>

                        <div className="grid gap-6 md:grid-cols-2">
                          <FormField
                            control={form.control}
                            name="proposerName"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>Nama</FormLabel>
                                <FormControl>
                                  <Input
                                    placeholder="Nama Lengkap"
                                    {...field}
                                    className="bg-[#F8F9FA] border-[#E9ECEF] focus:border-telkom-red focus:ring-telkom-red"
                                  />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                          <FormField
                            control={form.control}
                            name="unit"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>Unit</FormLabel>
                                <FormControl>
                                  <Input
                                    placeholder="Unit Kerja"
                                    {...field}
                                    className="bg-[#F8F9FA] border-[#E9ECEF] focus:border-telkom-red focus:ring-telkom-red"
                                  />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                        </div>

                        <div className="grid gap-6 md:grid-cols-2">
                          <FormField
                            control={form.control}
                            name="phone"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>Nomor Handphone</FormLabel>
                                <FormControl>
                                  <div className="relative">
                                    <Phone className="absolute left-3 top-3 h-4 w-4 text-[#ADB5BD]" />
                                    <Input
                                      placeholder="0812..."
                                      className="pl-10 bg-[#F8F9FA] border-[#E9ECEF] focus:border-telkom-red focus:ring-telkom-red"
                                      {...field}
                                    />
                                  </div>
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                          <FormField
                            control={form.control}
                            name="participantCount"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>Jumlah peserta</FormLabel>
                                <FormControl>
                                  <div className="relative">
                                    <Users className="absolute left-3 top-3 h-4 w-4 text-[#ADB5BD]" />
                                    <Input
                                      placeholder="Contoh: 10"
                                      className="pl-10 bg-[#F8F9FA] border-[#E9ECEF] focus:border-telkom-red focus:ring-telkom-red"
                                      {...field}
                                    />
                                  </div>
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                        </div>

                        <FormField
                          control={form.control}
                          name="schedule"
                          render={({ field }) => (
                            <FormItem className="flex flex-col">
                              <FormLabel>Jadwal</FormLabel>
                              <Popover>
                                <PopoverTrigger asChild>
                                  <FormControl>
                                    <Button
                                      variant={"outline"}
                                      className={cn(
                                        "w-full pl-3 text-left font-normal bg-[#F8F9FA] border-[#E9ECEF] h-11",
                                        !field.value && "text-muted-foreground",
                                      )}
                                    >
                                      {field.value ? (
                                        field.value
                                      ) : (
                                        <span>Pilih tanggal dan jam</span>
                                      )}
                                      <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                                    </Button>
                                  </FormControl>
                                </PopoverTrigger>
                                <PopoverContent
                                  className="w-[320px] sm:w-[350px] p-0 shadow-2xl border-slate-200 rounded-2xl overflow-hidden"
                                  align="start"
                                >
                                  <div className="p-4 border-b border-slate-100 bg-slate-50/50">
                                    <div className="flex items-center gap-2 mb-3">
                                      <Clock className="h-5 w-5 text-telkom-red" />
                                      <span className="text-xs font-bold uppercase tracking-widest text-slate-600">
                                        Jam Kunjungan
                                      </span>
                                    </div>
                                    <input
                                      type="time"
                                      className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xl font-bold text-slate-800 focus:outline-none focus:ring-4 focus:ring-telkom-red/5 focus:border-telkom-red transition-all"
                                      onChange={(e) => {
                                        const time = e.target.value;
                                        if (field.value) {
                                          const parts = field.value.split(", ");
                                          if (parts.length >= 2) {
                                            const newSchedule = `${parts[0]}, ${parts[1]}, ${time}`;
                                            field.onChange(newSchedule);
                                          } else {
                                            field.onChange(
                                              `${field.value}, ${time}`,
                                            );
                                          }
                                        } else {
                                          field.onChange(time);
                                        }
                                      }}
                                    />
                                  </div>
                                  <div className="p-3 bg-white">
                                    <div className="flex items-center gap-2 mb-3 px-1">
                                      <CalendarIcon className="h-4 w-4 text-telkom-red" />
                                      <span className="text-xs font-bold uppercase tracking-widest text-slate-600">
                                        Pilih Tanggal
                                      </span>
                                    </div>
                                    <Calendar
                                      mode="single"
                                      className="p-0 w-full"
                                      style={
                                        {
                                          "--cell-size": "42px",
                                        } as React.CSSProperties
                                      }
                                      classNames={{
                                        month_caption:
                                          "flex justify-center py-2 mb-2 relative items-center",
                                        caption_label:
                                          "text-base font-bold text-slate-800",
                                        nav: "flex items-center justify-between absolute w-full px-1 z-10",
                                        button_previous:
                                          "h-8 w-8 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-full transition-colors",
                                        button_next:
                                          "h-8 w-8 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-full transition-colors",
                                        head_cell:
                                          "text-slate-400 font-bold text-[10px] uppercase tracking-tighter w-[42px] py-2",
                                        day: "h-[42px] w-[42px] text-sm p-0 font-medium aria-selected:opacity-100",
                                        today:
                                          "bg-slate-100 text-telkom-red font-bold",
                                      }}
                                      selected={
                                        field.value
                                          ? new Date(
                                              field.value.split(", ")[1] ||
                                                field.value,
                                            )
                                          : undefined
                                      }
                                      onSelect={(date) => {
                                        if (date) {
                                          const dayName = format(date, "EEEE", {
                                            locale: id,
                                          });
                                          const dateStr = format(
                                            date,
                                            "dd MMM yyyy",
                                            { locale: id },
                                          );
                                          const currentTime =
                                            field.value?.split(", ")[2] ||
                                            "09:00";
                                          field.onChange(
                                            `${dayName}, ${dateStr}, ${currentTime}`,
                                          );
                                        }
                                      }}
                                      disabled={(date) =>
                                        date <
                                        new Date(
                                          new Date().setHours(0, 0, 0, 0),
                                        )
                                      }
                                      initialFocus
                                    />
                                  </div>
                                </PopoverContent>
                              </Popover>
                              <FormDescription>
                                Pilih tanggal dan tentukan jam kunjungan.
                              </FormDescription>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>

                      {/* Section: Jenis Kunjungan */}
                      <div className="space-y-6">
                        <div className="flex items-center gap-2 border-b border-[#F1F3F5] pb-2">
                          <Briefcase className="h-5 w-5 text-telkom-red" />
                          <h3 className="font-poppins font-bold text-[#1A1A1A]">
                            Akan memilih jenis kunjungan
                          </h3>
                        </div>

                        <FormField
                          control={form.control}
                          name="visitType"
                          render={({ field }) => (
                            <FormItem className="space-y-3">
                              <FormControl>
                                <RadioGroup
                                  onValueChange={field.onChange}
                                  defaultValue={field.value}
                                  className="grid gap-4 md:grid-cols-3"
                                >
                                  <FormItem className="flex items-center space-x-3 space-y-0 rounded-xl border border-[#E9ECEF] p-4 transition-colors hover:bg-[#F8F9FA] has-[:checked]:border-telkom-red has-[:checked]:bg-red-50">
                                    <FormControl>
                                      <RadioGroupItem
                                        value="Visitasi"
                                        className="text-telkom-red border-telkom-red"
                                      />
                                    </FormControl>
                                    <FormLabel className="font-medium cursor-pointer">
                                      Visitasi (kampus, institusi, komunitas
                                      dll)
                                    </FormLabel>
                                  </FormItem>
                                  <FormItem className="flex items-center space-x-3 space-y-0 rounded-xl border border-[#E9ECEF] p-4 transition-colors hover:bg-[#F8F9FA] has-[:checked]:border-telkom-red has-[:checked]:bg-red-50">
                                    <FormControl>
                                      <RadioGroupItem
                                        value="Lead"
                                        className="text-telkom-red border-telkom-red"
                                      />
                                    </FormControl>
                                    <FormLabel className="font-medium cursor-pointer">
                                      Lead
                                    </FormLabel>
                                  </FormItem>
                                  <FormItem className="flex items-center space-x-3 space-y-0 rounded-xl border border-[#E9ECEF] p-4 transition-colors hover:bg-[#F8F9FA] has-[:checked]:border-telkom-red has-[:checked]:bg-red-50">
                                    <FormControl>
                                      <RadioGroupItem
                                        value="External Partner"
                                        className="text-telkom-red border-telkom-red"
                                      />
                                    </FormControl>
                                    <FormLabel className="font-medium cursor-pointer">
                                      External Partner
                                    </FormLabel>
                                  </FormItem>
                                </RadioGroup>
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>

                      {/* Section: Lead Details (Always Visible) */}
                      <div className="space-y-6 pt-4">
                        <div className="border-t border-[#F1F3F5] pt-2" />

                        <div className="grid gap-6 md:grid-cols-2">
                          <FormField
                            control={form.control}
                            name="customerName"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>Nama Customer</FormLabel>
                                <FormControl>
                                  <Input
                                    placeholder="Nama Perusahaan/Instansi"
                                    {...field}
                                    className="bg-[#F8F9FA] border-[#E9ECEF] focus:border-telkom-red focus:ring-telkom-red"
                                  />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                          <FormField
                            control={form.control}
                            name="leadName"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>Nama Lead</FormLabel>
                                <FormControl>
                                  <Input
                                    placeholder="Nama Person in Charge"
                                    {...field}
                                    className="bg-[#F8F9FA] border-[#E9ECEF] focus:border-telkom-red focus:ring-telkom-red"
                                  />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                        </div>

                        <div className="grid gap-6 md:grid-cols-2">
                          <FormField
                            control={form.control}
                            name="verticalSegment"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>Vertical/Segment</FormLabel>
                                <FormControl>
                                  <Input
                                    placeholder="e.g. Finance, Gov, Edu"
                                    {...field}
                                    className="bg-[#F8F9FA] border-[#E9ECEF] focus:border-telkom-red focus:ring-telkom-red"
                                  />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                        </div>

                        <FormField
                          control={form.control}
                          name="generalRequirement"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>General Requirement</FormLabel>
                              <FormControl>
                                <div className="relative">
                                  <FileText className="absolute left-3 top-3 h-4 w-4 text-[#ADB5BD]" />
                                  <Textarea
                                    placeholder="Kebutuhan umum..."
                                    className="pl-10 bg-[#F8F9FA] border-[#E9ECEF] focus:border-telkom-red focus:ring-telkom-red min-h-[80px]"
                                    {...field}
                                  />
                                </div>
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />

                        <FormField
                          control={form.control}
                          name="specificUsecase"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Specific Usecase</FormLabel>
                              <FormControl>
                                <div className="relative">
                                  <Lightbulb className="absolute left-3 top-3 h-4 w-4 text-[#ADB5BD]" />
                                  <Textarea
                                    placeholder="Usecase spesifik yang ingin dibahas..."
                                    className="pl-10 bg-[#F8F9FA] border-[#E9ECEF] focus:border-telkom-red focus:ring-telkom-red min-h-[80px]"
                                    {...field}
                                  />
                                </div>
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>

                      <Button
                        type="submit"
                        className="h-12 w-full bg-telkom-red text-white hover:bg-[#CC0000] shadow-lg shadow-red-100 transition-all active:scale-[0.98]"
                        disabled={isLoading}
                      >
                        {isLoading ? (
                          <div className="flex items-center gap-2">
                            <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                            Mengirim...
                          </div>
                        ) : (
                          <div className="flex items-center gap-2 font-bold">
                            Kirim Registrasi
                            <ChevronRight className="h-5 w-5" />
                          </div>
                        )}
                      </Button>
                    </form>
                  </Form>
                </motion.div>
              ) : (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center rounded-3xl border border-[#DEE2E6] bg-white p-12 text-center shadow-xl"
                >
                  <div className="mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-red-50 text-telkom-red">
                    <CheckCircle2 className="h-12 w-12" />
                  </div>
                  <h2 className="font-poppins text-3xl font-bold tracking-tight text-[#1A1A1A]">
                    Registrasi Berhasil!
                  </h2>
                  <p className="mt-4 max-w-sm text-[#6C757D]">
                    Terima kasih,{" "}
                    <span className="font-bold text-[#1A1A1A]">
                      {form.getValues("proposerName")}
                    </span>
                    . Data kunjungan Anda telah kami terima dan akan segera
                    diproses oleh tim AI CoE.
                  </p>
                  <Button
                    variant="outline"
                    className="mt-10 border-[#DEE2E6] text-[#495057] hover:bg-[#F8F9FA]"
                    onClick={() => {
                      setIsSubmitted(false);
                      form.reset();
                    }}
                  >
                    Registrasi Baru
                  </Button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </main>

      <footer className="border-t border-[#F1F3F5] bg-white py-8">
        <div className="mx-auto max-w-6xl px-4 text-center">
          <p className="text-sm text-[#ADB5BD]">
            © 2026 AI Center of Excellence. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
