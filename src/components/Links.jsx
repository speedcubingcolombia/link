export default function LinkAlternativo({ title, url, imagen }) {
  return (
      <div className="flex flex-col justify-center p-4">
        <a href={url}>
          <button className="w-full py-3 px-6 flex justify-center items-center relative">
            <style>
              {`
                button {
                  background: #fffdef;
                  border: none;
                  color: black;
                  margin: 0.7rem 0;
                  padding: 0.8rem 7rem;
                  font-size: 1rem;
                  transition: transform 0.2s ease-in-out;
                  cursor: pointer;
                  border-radius: 0.5rem;
                  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.5);
                  font-family: 'Inter', sans-serif;
                  font-weight: 500;
                }

                button:hover {
                  transform: scale(1.05);
                }
                
                button:focus {
                  outline: none;
                }

                button:active {
                  transform: scale(0.95);
                }
              `}
            </style>
            <span className="font-semibold flex-1 text-center">{title}</span>
            <img
              src={imagen}
              alt=""
              className="object-contain ml-2 scale-100"
            />
          </button>
        </a>
      </div>
  );
}

