export default function LinkAlternativo({ title, url }) {
  return (
    <div className="flex flex-col items-center justify-center w-full gap-y-8">
      <div className="flex flex-col justify-center cursor-pointer w-full max-w-md relative">
        <a href={url}>
          <button className="w-[24rem] h-full flex items-center justify-center gap-2 whitespace-nowrap right-[1rem]">
            <style>
              {`
                button {
                  background: #fffdef;
                  border: none;
                  color: black;
                  margin: 0.75rem 0;
                  padding: 1rem 5.5rem;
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
            <span className="font-semibold">{title}</span>

            <img
                  src="/Icons/2222.svg"
                  alt=""
                  className="scale-40"
            />

          </button>
        </a>
      </div>
    </div>
  );
}

