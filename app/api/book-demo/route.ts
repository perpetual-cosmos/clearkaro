import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    
    // Validate request body
    const { name, phone, course, city, timeSlot } = body;
    
    if (!name || !phone || !course || !city || !timeSlot) {
      return NextResponse.json(
        { success: false, message: "Missing required fields" },
        { status: 400 }
      );
    }

    // Process the booking (e.g., store in database, send email)
    // For this implementation, we will mock the process
    console.log("New Demo Booking Received:", { name, phone, course, city, timeSlot });

    // Mock WhatsApp notification to admin
    console.log(`[WhatsApp API Mock] Sending notification to Admin: New booking from ${name} (${phone}) for ${course} in ${city} at ${timeSlot}.`);

    // Add a slight delay to simulate processing
    await new Promise((resolve) => setTimeout(resolve, 1000));

    return NextResponse.json({
      success: true,
      message: "Demo booking confirmed. We will contact you shortly.",
    });
  } catch (error) {
    console.error("Error processing booking:", error);
    return NextResponse.json(
      { success: false, message: "Internal server error" },
      { status: 500 }
    );
  }
}
