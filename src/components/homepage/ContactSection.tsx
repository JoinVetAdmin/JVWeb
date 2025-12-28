const ContactSection = () => (
  <section className="py-20 bg-gray-50" id="contact">
    <div className="container mx-auto px-4 flex flex-col md:flex-row gap-12 items-center">
      <div className="flex-1 space-y-6">
        <h2 className="text-3xl font-bold mb-4">Get advice from our experts</h2>
        <div className="text-gray-700">
          <div className="mb-2"><span className="font-semibold">Phone Number</span><br/>(+44) 123 456 789</div>
          <div className="mb-2"><span className="font-semibold">Locations</span><br/>Regina ST, London, SK 8GH.</div>
          <div className="mb-2"><span className="font-semibold">Email</span><br/>email@youradress.com</div>
        </div>
        <div className="flex gap-4 mt-4">
          <a href="#" className="text-cyan-500">FB</a>
          <a href="#" className="text-cyan-500">TW</a>
          <a href="#" className="text-cyan-500">IG</a>
          <a href="#" className="text-cyan-500">YT</a>
        </div>
      </div>
      <div className="flex-1 w-full h-64 md:h-80">
        <iframe
          src="https://www.google.com/maps?q=London,+UK&output=embed"
          width="100%"
          height="100%"
          className="rounded-lg border"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox"
          title="Google Maps - London, UK"
          onError={(e) => {
            console.warn('Google Maps iframe failed to load:', e);
            // Fallback to a static image or link
            const iframe = e.target as HTMLIFrameElement;
            iframe.style.display = 'none';
            const parent = iframe.parentElement;
            if (parent) {
              parent.innerHTML = `
                <div class="flex items-center justify-center h-full bg-gray-100 rounded-lg border">
                  <div class="text-center">
                    <p class="text-gray-600 mb-2">Map temporarily unavailable</p>
                    <a href="https://www.google.com/maps?q=London,+UK" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">
                      View on Google Maps
                    </a>
                  </div>
                </div>
              `;
            }
          }}
        ></iframe>
      </div>
      <div className="flex-1 max-w-md w-full bg-white rounded-lg shadow p-8">
        <h3 className="text-xl font-bold mb-4">Get an Appointment</h3>
        <form className="space-y-4">
          <input type="text" placeholder="Your Name" className="w-full border rounded px-3 py-2" />
          <div className="flex gap-2">
            <input type="text" placeholder="Telephone" className="w-1/2 border rounded px-3 py-2" />
            <input type="email" placeholder="Email" className="w-1/2 border rounded px-3 py-2" />
          </div>
          <input type="date" className="w-full border rounded px-3 py-2" />
          <textarea placeholder="Message" className="w-full border rounded px-3 py-2" rows={3}></textarea>
          <button type="submit" className="w-full bg-blue-600 text-white font-bold py-2 rounded hover:bg-blue-700 transition">SUBMIT</button>
        </form>
      </div>
    </div>
  </section>
);

export default ContactSection; 