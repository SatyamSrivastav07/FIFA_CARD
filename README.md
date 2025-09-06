# FIFA Player Card Generator - FC KIET

This project is a **FIFA Ultimate Team-style player card generator** where users can edit a player's stats, image, and details, and download the card as an image. The card also automatically calculates the **overall rating** based on the player's stats and position.

---

## Folder Structure

project-folder/
│
├─ index.html # Main HTML file
├─ style.css # All styling
├─ script.js # JavaScript logic
├─ README.md # Project documentation
└─ assets/
├─ india.jpeg # Flag image
└─ images.jpeg # Club logo


---

## Features

- **Editable Player Details**
  - Player Name
  - Position
  - Stats: PAC, SHO, PAS, DRI, DEF, PHY
  - Player Image upload
  - Card Type: Gold, Silver, Bronze, Special (with gradient backgrounds)

- **Dynamic Overall Rating**
  - Automatically calculates overall rating based on **position-specific weights**:
    - **Forward Positions** (ST, LW, RW, CAM):  
      - Attacking (PAC, SHO, DRI): 70%  
      - Mid (PAS): 20%  
      - Defensive (DEF, PHY): 10%
    - **Midfield Positions** (RM, CM, LM, CDM):  
      - Attacking: 40%  
      - Mid: 40%  
      - Defensive: 20%
    - **Defender Positions** (CB, LB, RB):  
      - Attacking: 10%  
      - Mid: 20%  
      - Defensive: 70%
  - **Defensive stats:** DEF, PHY  
  - **Attacking stats:** PAC, SHO, DRI  
  - **Mid stats:** PAS  

- **Downloadable Card**
  - Uses `html2canvas` to save the card as a PNG image.

- **Responsive Design**
  - Card layout works well on different screen sizes.
  - Gradient backgrounds for different card types.

- **Club Branding**
  - FC KIET logo on the card.
  - Flag image for player nationality.

- **Bottom Text**
  - Always displays: `FC KIET - UNITED WE RISE`

---

## How Overall Rating is Calculated

The **overall rating** is calculated dynamically using **weighted averages** based on the player’s position:

overall = (average of attacking stats * weightAttack)
+ (passing stats * weightMid)
+ (average of defensive stats * weightDef)


- **Example for ST (Forward)**:
  - PAC = 90, SHO = 85, DRI = 88  
  - PAS = 75  
  - DEF = 60, PHY = 70  
  - Weighting: Attack 70%, Mid 20%, Defense 10%  



overall = ((90+85+88)/3 * 0.7) + (75*0.2) + ((60+70)/2 * 0.1)
≈ 85


The formula dynamically updates as the **position or stats are changed** in the editor.

---

## How to Use

1. Open `index.html` in a browser.  
2. Edit the player information in the **Controls** panel:
   - Name, Position, Stats, Card Type.  
   - Upload a custom player image.  
3. Overall rating updates automatically based on **position and stats**.  
4. Click **Download Card** to save your FIFA-style card as a PNG image.

---

## Technologies Used

- HTML5  
- CSS3 (flexbox, grid, gradient backgrounds)  
- JavaScript (DOM manipulation, FileReader, html2canvas)  
- Assets: Images for flag and club logo  

---

## Customizing

- Add your own **images** to the `assets` folder and update the `<img>` paths.  
- Change **gradient colors** for card types in `script.js` and `style.css`.  
- Adjust **stat weightings** in `calculateOverall()` function in `script.js` for different gameplay rules.

---

This project creates a **fully interactive, editable FIFA player card** that mimics the **Ultimate Team design** with position-based stat weighting.
