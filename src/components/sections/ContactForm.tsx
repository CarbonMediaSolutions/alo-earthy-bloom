import { useState } from "react";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";

const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, { message: "Please enter your name." })
    .max(100, { message: "Name must be less than 100 characters." }),
  email: z
    .string()
    .trim()
    .email({ message: "Please enter a valid email address." })
    .max(255, { message: "Email must be less than 255 characters." }),
  message: z
    .string()
    .trim()
    .min(20, { message: "Please tell us a little more (at least 20 characters)." })
    .max(2000, { message: "Message must be less than 2000 characters." })
    .refine((val) => (val.match(/(https?:\/\/|www\.)/gi) ?? []).length <= 2, {
      message: "Your message contains too many links.",
    }),
});

const groomsRoomSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, { message: "Please enter your name." })
    .max(100, { message: "Name must be less than 100 characters." }),
  email: z
    .string()
    .trim()
    .email({ message: "Please enter a valid email address." })
    .max(255, { message: "Email must be less than 255 characters." }),
  weddingDate: z
    .string()
    .trim()
    .min(1, { message: "Please select your wedding date." }),
  weddingVenue: z
    .string()
    .trim()
    .min(2, { message: "Please enter your wedding venue." })
    .max(150, { message: "Wedding venue must be less than 150 characters." }),
  message: z
    .string()
    .trim()
    .max(1700, { message: "Message must be less than 1700 characters." })
    .refine((val) => (val.match(/(https?:\/\/|www\.)/gi) ?? []).length <= 2, {
      message: "Your message contains too many links.",
    }),
});

interface ContactFormProps {
  enquiry?: "grooms-room";
}

export function ContactForm({ enquiry }: ContactFormProps) {
  const isGroomsRoom = enquiry === "grooms-room";
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    weddingDate: "",
    weddingVenue: "",
    message: "",
    website: "", // honeypot — must stay empty
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Honeypot: silently pretend success, send nothing
    if (formData.website.trim() !== "") {
      toast.success("Message sent successfully! We'll get back to you soon.");
      setFormData({ name: "", email: "", weddingDate: "", weddingVenue: "", message: "", website: "" });
      return;
    }

    let payload: { name: string; email: string; message: string };

    if (isGroomsRoom) {
      const result = groomsRoomSchema.safeParse({
        name: formData.name,
        email: formData.email,
        weddingDate: formData.weddingDate,
        weddingVenue: formData.weddingVenue,
        message: formData.message,
      });

      if (!result.success) {
        const fieldErrors: Record<string, string> = {};
        result.error.issues.forEach((issue) => {
          const key = issue.path[0] as string;
          if (!fieldErrors[key]) fieldErrors[key] = issue.message;
        });
        setErrors(fieldErrors);
        toast.error(result.error.issues[0].message);
        return;
      }

      payload = {
        name: result.data.name ?? "",
        email: result.data.email ?? "",
        message: `GROOM'S ROOM ENQUIRY\nWedding date: ${result.data.weddingDate ?? ""}\nWedding venue: ${result.data.weddingVenue ?? ""}\n\n${result.data.message || "(no message)"}`,
      };
    } else {
      const result = contactSchema.safeParse({
        name: formData.name,
        email: formData.email,
        message: formData.message,
      });

      if (!result.success) {
        const fieldErrors: Record<string, string> = {};
        result.error.issues.forEach((issue) => {
          const key = issue.path[0] as string;
          if (!fieldErrors[key]) fieldErrors[key] = issue.message;
        });
        setErrors(fieldErrors);
        toast.error(result.error.issues[0].message);
        return;
      }

      payload = {
        name: result.data.name ?? "",
        email: result.data.email ?? "",
        message: result.data.message ?? "",
      };
    }

    setErrors({});
    setIsSubmitting(true);

    try {
      const { data, error } = await supabase.functions.invoke("send-contact-email", {
        body: { ...payload, website: "" },
      });

      if (error) throw error;
      if (data?.error) throw new Error(data.error);

      toast.success("Message sent successfully! We'll get back to you soon.");
      setFormData({ name: "", email: "", weddingDate: "", weddingVenue: "", message: "", website: "" });
    } catch (error: any) {
      toast.error(error?.message || "Failed to send message. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6" noValidate>
      {/* Honeypot field — hidden from humans, tempting to bots */}
      <div className="absolute w-px h-px -m-px overflow-hidden opacity-0 pointer-events-none" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input
          type="text"
          id="website"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          value={formData.website}
          onChange={(e) => setFormData({ ...formData, website: e.target.value })}
        />
      </div>

      <div>
        <Input
          type="text"
          placeholder="Your Name"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          maxLength={100}
          required
          aria-invalid={!!errors.name}
          className="bg-card border-border h-12"
        />
        {errors.name && <p className="mt-2 text-sm text-destructive font-body">{errors.name}</p>}
      </div>
      <div>
        <Input
          type="email"
          placeholder="Your Email"
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          maxLength={255}
          required
          aria-invalid={!!errors.email}
          className="bg-card border-border h-12"
        />
        {errors.email && <p className="mt-2 text-sm text-destructive font-body">{errors.email}</p>}
      </div>
      {isGroomsRoom && (
        <>
          <div>
            <label htmlFor="wedding-date" className="block font-body text-sm text-muted-foreground mb-2">
              Wedding date
            </label>
            <Input
              id="wedding-date"
              type="date"
              value={formData.weddingDate}
              onChange={(e) => setFormData({ ...formData, weddingDate: e.target.value })}
              required
              aria-invalid={!!errors.weddingDate}
              className="bg-card border-border h-12"
            />
            {errors.weddingDate && <p className="mt-2 text-sm text-destructive font-body">{errors.weddingDate}</p>}
          </div>
          <div>
            <Input
              type="text"
              placeholder="Wedding venue"
              value={formData.weddingVenue}
              onChange={(e) => setFormData({ ...formData, weddingVenue: e.target.value })}
              maxLength={150}
              required
              aria-invalid={!!errors.weddingVenue}
              className="bg-card border-border h-12"
            />
            {errors.weddingVenue && <p className="mt-2 text-sm text-destructive font-body">{errors.weddingVenue}</p>}
          </div>
        </>
      )}
      <div>
        <Textarea
          placeholder={isGroomsRoom ? "Anything else we should know? (optional)" : "Message"}
          value={formData.message}
          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
          maxLength={isGroomsRoom ? 1700 : 2000}
          required={!isGroomsRoom}
          rows={5}
          aria-invalid={!!errors.message}
          className="bg-card border-border resize-none"
        />
        {errors.message && <p className="mt-2 text-sm text-destructive font-body">{errors.message}</p>}
      </div>
      <Button type="submit" className="w-full" size="lg" disabled={isSubmitting}>
        {isSubmitting ? "Sending..." : "Send Message"}
      </Button>
    </form>
  );
}
