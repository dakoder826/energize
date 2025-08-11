"use client";
import { useState } from "react";
import { X } from "lucide-react";
import { useSubmitFeedback } from "../lib/feedback";

export default function FeedbackModal({ isOpen, onClose }) {
  const [feedback, setFeedback] = useState("");
  const [email, setEmail] = useState("");
  const [rating, setRating] = useState(0);
  const [submitted, setSubmitted] = useState(false);

  const { mutate: submitFeedback, isPending, error } = useSubmitFeedback();

  const handleSubmit = async (e) => {
    e.preventDefault();

    submitFeedback(
      {
        rating,
        feedback,
        email,
        timestamp: new Date().toISOString(),
      },
      {
        onSuccess: () => {
          setSubmitted(true);
          setTimeout(() => {
            onClose();
            setSubmitted(false);
            setFeedback("");
            setEmail("");
            setRating(0);
          }, 2000);
        },
      }
    );
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-md z-50 flex items-center justify-center p-4">
      <div className="bg-gradient-to-br from-blue-900 via-indigo-900 to-purple-900 rounded-3xl w-full max-w-md p-8 border border-white/10 shadow-2xl">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-200 to-cyan-100">
            Share Your Thoughts
          </h2>
          <button
            onClick={onClose}
            className="text-blue-200/70 hover:text-white transition-colors"
          >
            <X size={24} />
          </button>
        </div>

        {submitted ? (
          <div className="text-center py-12">
            <p className="text-2xl font-semibold text-transparent bg-clip-text bg-gradient-to-r from-blue-200 to-cyan-100">
              Thank you for your feedback!
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-8">
            <div>
              <label className="block text-sm font-medium text-blue-100 mb-2">
                How would you rate your experience?
              </label>
              <div className="flex gap-3 justify-center">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setRating(star)}
                    className={`text-4xl transition-all duration-300 transform hover:scale-110 ${
                      star <= rating
                        ? "text-blue-300"
                        : "text-indigo-900 hover:text-indigo-700"
                    }`}
                  >
                    ★
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-blue-100 mb-2">
                Your email (optional)
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-blue-200/50 focus:outline-none focus:border-blue-300/50 focus:ring-2 focus:ring-blue-500/20 transition-all duration-200"
                placeholder="your@email.com"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-blue-100 mb-2">
                Your feedback
              </label>
              <textarea
                value={feedback}
                onChange={(e) => setFeedback(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-blue-200/50 focus:outline-none focus:border-blue-300/50 focus:ring-2 focus:ring-blue-500/20 transition-all duration-200"
                placeholder="Tell us what you think..."
                rows={4}
              />
            </div>

            {error?.message && (
              <p className="text-red-300 text-sm bg-red-900/20 px-4 py-2 rounded-lg">
                {error.message}
              </p>
            )}

            <button
              type="submit"
              disabled={isPending || !rating}
              className={`w-full py-4 px-6 rounded-xl font-medium transition-all duration-300 
                ${
                  isPending || !rating
                    ? "bg-indigo-900/50 text-blue-200/50 cursor-not-allowed"
                    : "bg-gradient-to-r from-blue-500 to-purple-500 text-white hover:from-blue-400 hover:to-purple-400 transform hover:-translate-y-0.5 hover:shadow-lg"
                }`}
            >
              {isPending ? "Submitting..." : "Submit Feedback"}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
