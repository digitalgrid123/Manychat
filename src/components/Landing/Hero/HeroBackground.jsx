export const HeroBackground = () => {
  return (
    <div className="absolute bottom-0 right-0 w-1/2 h-64 bg-gradient-to-t from-black/20 to-transparent">
      <div
        className="w-full h-full bg-cover bg-center opacity-40"
        style={{
          backgroundImage:
            "url('data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 800 400%22%3E%3Cpath fill=%22%23000%22 opacity=%220.2%22 d=%22M0 200 Q200 100 400 200 T800 200 L800 400 L0 400 Z%22/%3E%3C/svg%3E')",
        }}
      />
    </div>
  );
};
