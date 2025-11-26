export default function ContactPage() {
  return (
    <div className="max-w-3xl mx-auto py-16 px-4">
      {/* PAGE HEADER */}
      <h1 className="text-4xl font-bold text-center mb-4">Contact Us</h1>
      <p className="text-center text-muted-foreground max-w-xl mx-auto">
        Have questions, feedback, or collaboration ideas? We'd love to hear from
        you!
      </p>

      {/* CONTACT CARD */}
      <div className="mt-10 p-8 rounded-xl border bg-base-100 shadow-sm">
        <form className="space-y-5">
          {/* Name */}
          <div>
            <label className="font-medium">Full Name</label>
            <input
              type="text"
              placeholder="Your name"
              className="input input-bordered w-full mt-1"
              required
            />
          </div>

          {/* Email */}
          <div>
            <label className="font-medium">Email Address</label>
            <input
              type="email"
              placeholder="Your email"
              className="input input-bordered w-full mt-1"
              required
            />
          </div>

          {/* Subject */}
          <div>
            <label className="font-medium">Subject</label>
            <input
              type="text"
              placeholder="Message subject"
              className="input input-bordered w-full mt-1"
              required
            />
          </div>

          {/* Message */}
          <div>
            <label className="font-medium">Message</label>
            <textarea
              className="textarea textarea-bordered w-full h-32 mt-1"
              placeholder="Write your message..."
              required
            ></textarea>
          </div>

          {/* Submit */}
          <button className="btn btn-primary w-full text-lg mt-4">
            Send Message
          </button>
        </form>
      </div>

      {/* OTHER OPTIONS */}
      <div className="mt-12 text-center space-y-3 text-muted-foreground">
        <p>Prefer email?</p>
        <a
          href="mailto:support@noteverse.com"
          className="underline hover:text-primary"
        >
          support@noteverse.com
        </a>

        <p className="mt-6">Or connect with us on:</p>
        <div className="flex justify-center gap-4 text-xl">
          <a href="#" className="hover:text-primary">
            🌐
          </a>
          <a href="#" className="hover:text-primary">
            🐦
          </a>
          <a href="#" className="hover:text-primary">
            📸
          </a>
        </div>
      </div>
    </div>
  );
}
