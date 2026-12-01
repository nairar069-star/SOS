Helloo, I'm work on my project this game called SOS.com

This is Classic SOS game on an 8x8 board, built with React, you can play against CPU or a friend (next ship), and customize the look with color themes on sidebar!

![alt text](Demo.png)
 
Live demo: https://sos-com2.vercel.app/

How to Play:
          1. Take turns placing your S or O on the board
          2. Make a sequence S-O-S to score a point
          3. Each SOS you create gives you another turn.
          4. if you make double(SOSOS) or triple(SOSOSOS) SOS sequence you get double and triple score!
          6. The player with the highest score wins.

          note: you can play it by ur cursor, or just use ur arrow key instead  PRESS 'A' for O, 'S' for S
          HAVE FUNN!

Features (1 Dec update)
        - Play vs CPU
        - Account system (IMPORTANT ALL OF THIS JUST USE LOCAL STORAGE)
        if you want to login, sign up first and straight to login page.
        -Selectable color themes 
              1.Default
              2.Ocean
              3.Sunset
              4.Phantom (special)

        Tect Stack
        React, Vite, Tailwind CSS v4, Ant Design (sidebar), Framer Motion (animations), localstorage for saving data and last vercel to deploy the Demo.


## Known Limitations

- Accounts and passwords are stored in localStorage only. This is fine for a demo but **not secure** a real version needs a backend.
- Online multiplayer is not available yet.
- The CPU is simple: it takes an SOS when it can, otherwise plays randomly.