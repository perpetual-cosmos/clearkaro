"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Loader2, CheckCircle2 } from "lucide-react";

const formSchema = z.object({
  name: z.string().min(2, { message: "Name must be at least 2 characters." }),
  phone: z.string().regex(/^[6-9]\d{9}$/, { message: "Please enter a valid 10-digit Indian mobile number." }),
  course: z.string().min(1, { message: "Please select a course or class." }),
  city: z.string().min(1, { message: "Please enter your city." }),
  timeSlot: z.string().min(1, { message: "Please select a preferred time slot." }),
});

export default function DemoBookingForm({ isModal = false }: { isModal?: boolean }) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      phone: "",
      course: "",
      city: "",
      timeSlot: "",
    },
  });

  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    setIsSubmitting(true);
    try {
      const response = await fetch("/api/book-demo", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(values),
      });
      
      if (response.ok) {
        setIsSuccess(true);
      } else {
        console.error("Submission failed");
      }
    } catch (error) {
      console.error("Error submitting form", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSuccess) {
    return (
      <div className={isModal ? "text-center py-8" : "bg-ink-card border border-brand-border rounded-3xl p-8 md:p-12 text-center shadow-2xl"}>
        <div className="w-20 h-20 bg-gold/10 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle2 className="w-10 h-10 text-gold" />
        </div>
        <h3 className="text-3xl font-display font-bold text-primary mb-4">Request Received!</h3>
        <p className="text-muted-text mb-8">
          Thank you for showing interest. Our academic counselor will call you within 24 hours to confirm your free demo class slot.
        </p>
        <Button onClick={() => setIsSuccess(false)} variant="outline" className="border-gold text-gold hover:bg-gold/10">
          Book Another Demo
        </Button>
      </div>
    );
  }

  return (
    <div className={isModal ? "relative" : "bg-ink-card border border-brand-border rounded-3xl p-8 md:p-12 shadow-2xl relative overflow-hidden"}>
      {!isModal && <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-gold-light via-gold to-gold-muted" />}
      <h3 className="text-3xl font-display font-bold text-primary mb-2">Book Your Free Demo</h3>
      <p className="text-muted-text mb-8">Experience 1-on-1 personalized learning today.</p>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <div className="space-y-2">
          <Label htmlFor="name">Student's Name</Label>
          <Input id="name" placeholder="John Doe" {...register("name")} className="bg-ink border-brand-border focus-visible:ring-gold" />
          {errors.name && <p className="text-destructive text-sm">{errors.name.message}</p>}
        </div>

        <div className="space-y-2">
          <Label htmlFor="phone">Phone Number</Label>
          <div className="relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-text text-sm">+91</span>
            <Input id="phone" placeholder="9876543210" {...register("phone")} className="pl-10 bg-ink border-brand-border focus-visible:ring-gold" />
          </div>
          {errors.phone && <p className="text-destructive text-sm">{errors.phone.message}</p>}
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <Label htmlFor="course">Class / Course</Label>
            <select
              id="course"
              {...register("course")}
              className="flex h-10 w-full rounded-md border border-brand-border bg-ink px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <option value="">Select a subject...</option>
              <optgroup label="School Subjects">
                <option value="maths">Mathematics</option>
                <option value="science">Science</option>
                <option value="physics">Physics</option>
                <option value="chemistry">Chemistry</option>
              </optgroup>
              <optgroup label="Coding">
                <option value="python">Python</option>
                <option value="java">Java</option>
                <option value="mern">MERN Stack</option>
              </optgroup>
            </select>
            {errors.course && <p className="text-destructive text-sm">{errors.course.message}</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor="city">City</Label>
            <Input id="city" placeholder="e.g. Kanpur, Delhi" {...register("city")} className="bg-ink border-brand-border focus-visible:ring-gold" />
            {errors.city && <p className="text-destructive text-sm">{errors.city.message}</p>}
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="timeSlot">Preferred Time Slot</Label>
          <select
            id="timeSlot"
            {...register("timeSlot")}
            className="flex h-10 w-full rounded-md border border-brand-border bg-ink px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <option value="">Select a time...</option>
            <option value="morning">Morning (10 AM - 1 PM)</option>
            <option value="afternoon">Afternoon (2 PM - 5 PM)</option>
            <option value="evening">Evening (5 PM - 8 PM)</option>
          </select>
          {errors.timeSlot && <p className="text-destructive text-sm">{errors.timeSlot.message}</p>}
        </div>

        <Button type="submit" disabled={isSubmitting} className="w-full bg-gold hover:bg-gold-light text-ink font-bold h-12">
          {isSubmitting ? (
            <>
              <Loader2 className="mr-2 h-5 w-5 animate-spin" /> Submitting...
            </>
          ) : (
            "Confirm Booking"
          )}
        </Button>
      </form>
    </div>
  );
}
