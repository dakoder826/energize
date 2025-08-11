// import { useMutation } from "@tanstack/react-query";
// import { Resend } from "resend";

// const resend = new Resend(import.meta.env.VITE_RESEND_API_KEY);

// // Server-side submission function
// async function submitFeedbackToServer(data) {
//   try {
//     const { data: emailData, error } = await resend.emails.send({
//       from: "Toodr <onboarding@resend.dev>",
//       to: ["chibernard321@gmail.com"],
//       replyTo: data.email || undefined,
//       subject: `New Feedback - Rating: ${data.rating}/5`,
//       html: `
//         <div style="font-family: Arial, sans-serif; padding: 20px; max-width: 600px; color: #333;">
//           <h2 style="color: #2563eb; margin-bottom: 20px;">New Feedback Received</h2>
//           <div style="background-color: #f8fafc; border-radius: 8px; padding: 20px; margin: 20px 0;">
//             <div style="margin-bottom: 15px;">
//               <strong>Rating:</strong> ${"⭐".repeat(data.rating)}
//             </div>
//             ${
//               data.email
//                 ? `
//               <div style="margin-bottom: 15px;">
//                 <strong>Email:</strong> ${data.email}
//               </div>
//             `
//                 : ""
//             }
//             <div style="margin-bottom: 15px;">
//               <strong>Time:</strong> ${new Date(
//                 data.timestamp
//               ).toLocaleString()}
//             </div>
//             <div>
//               <strong>Feedback:</strong>
//               <p style="white-space: pre-wrap; margin: 10px 0; line-height: 1.5;">
//                 ${data.feedback}
//               </p>
//             </div>
//           </div>
//         </div>
//       `,
//     });

//     if (error) {
//       throw new Error(error.message);
//     }

//     return { success: true, data: emailData };
//   } catch (error) {
//     console.error("Error sending feedback:", error);
//     throw new Error("Failed to submit feedback");
//   }
// }

// // TanStack Query mutation hook
// export function useSubmitFeedback() {
//   return useMutation({
//     mutationFn: submitFeedbackToServer,
//     onSuccess: () => {
//       console.log("Feedback submitted successfully");
//     },
//     onError: (error) => {
//       console.error("Error submitting feedback:", error);
//     },
//   });
// }

// // Optional: Export the server function if needed elsewhere
// export { submitFeedbackToServer };
