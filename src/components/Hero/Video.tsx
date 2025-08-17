export default function Video() {
  return (
    <section className="w-full relative h-[100vh] overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full">
      <iframe
        className="absolute top-0 left-0 w-[100vw] h-[56.25vw] min-h-full min-w-full"
        src="https://www.youtube.com/embed/E1czmX6bjFA?autoplay=1&mute=0&controls=0&loop=1&playlist=E1czmX6bjFA&modestbranding=1&rel=0"
        title="Video Background"
        frameBorder="0"
        allow="autoplay; fullscreen"
        allowFullScreen
      ></iframe>
      </div>
    </section>
    
  );
}
