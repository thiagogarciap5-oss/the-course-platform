import { Course, Lesson, Module } from '@/lib/types';

export const courses: Course[] = [
  {
    id: 'roblox-studio-mastery',
    slug: 'roblox-studio-mastery',
    title: 'Roblox Studio Mastery: Complete Guide',
    tagline: 'THE definitive course covering every tool, every feature, every secret in Roblox Studio',
    description: `Welcome to THE Roblox Studio course. This isn't just another tutorial — this is the most comprehensive Roblox development course ever created.

Whether you want to create epic games, design stunning experiences, or build a career in game development, this course covers EVERYTHING.

**What makes this course different?**
- Every single tool in Roblox Studio is explained in depth
- No prior experience required — we start from zero
- 500| lessons covering basics to advanced techniques
- Real projects you can publish and share
- Updated regularly with new content

**You'll learn:**
- All scripting languages (Luau, Lua fundamentals)
- Every part tool and their hidden features
- Terrain editing from beginner to master level
- Animation system inside and out
- UI/UX design principles
- Physics and mechanics
- Monetization strategies
- Publishing and growing your game`,
    thumbnail: 'https://images.unsplash.com/photo-1614680376573-df3480f0c6ff?w=800',
    category: 'tech',
    difficulty: 'all-levels',
    totalLessons: 523,
    totalDuration: 785,
    instructor: 'The Course AI',
    featured: true,
    tags: ['Roblox', 'Luau', 'Game Development', 'Scripting', 'Studio', 'Building', 'Animation', 'UI', 'Monetization'],
    createdAt: '2024-01-01',
    updatedAt: '2024-01-15',
    modules: [
      {
        id: 'module-1-getting-started',
        title: 'Module 1: Getting Started with Roblox Studio',
        description: 'Your complete introduction to Roblox Studio - every menu, every button, every tool explained',
        order: 1,
        lessons: [
          {
            id: 'rs-1-1',
            slug: 'introduction-to-roblox-studio',
            title: 'Lesson 1.1: What is Roblox Studio? (Complete Overview)',
            duration: 18,
            content: `# What is Roblox Studio?

Welcome to the most comprehensive Roblox Studio course ever created. In this lesson, you'll learn exactly what Roblox Studio is and why it's the most powerful free game creation tool available.

## What You'll Learn

- What Roblox Studio is and its purpose
- Why Roblox Studio is different from other game engines
- The history and evolution of Roblox development
- What you can create with Roblox Studio

## What is Roblox Studio?

Roblox Studio is the **free, browser-based** game development environment created by Roblox Corporation. Unlike Unity, Unreal Engine, or Godot, Roblox Studio is:

1. **Free to use** — No expensive licenses or subscriptions
2. **Browser-based** — Works in any modern web browser
3. **Beginner-friendly** — Visual tools alongside code
4. **Powerful** — Used by developers earning millions

### Key Features of Roblox Studio

| Feature | Description |
|---------|-------------|
| Luau Scripting | Built-in programming language |
| 3D World Building | Full terrain and object tools |
| Physics Engine | Realistic physics simulation |
| Animation Tools | Create custom animations |
| UI Designer | Build interfaces and menus |
| Asset Library | Access thousands of free assets |
| Multiplayer Support | Built-in networking |
| Monetization | Developer products and game passes |

## Why Roblox Studio is Different

Unlike traditional game engines, Roblox Studio is designed with **collaboration** and **accessibility** in mind:

- **Built-in multiplayer** — Networking is built-in, not an afterthought
- **Instant publishing** — One click to publish your game globally
- **Built-in economy** — Robux integration is native
- **Massive audience** — 200| million monthly active users

## What Can You Create?

The possibilities are nearly endless:

### Game Genres
- Roleplay games (RP)
- Simulator games
- Tycoon games
- Horror games
- Platformers
- Fighting games
- Racing games
- Puzzle games
- Adventure games
- Social hangout spaces

### Experiences Beyond Games
- Virtual concerts
- Virtual classrooms
- Interactive storytelling
- Virtual museums
- Training simulations
- Virtual tours

## System Requirements

Before we dive in, let's make sure your computer can handle Roblox Studio:

### Minimum Requirements
- **OS:** Windows 10 or later, macOS 10.13 or later
- **Processor:** Intel Core i5 (or equivalent)
- **RAM:** 4 GB
- **Graphics:** DirectX 11 compatible
- **Storage:** 100 MB for Studio, more for projects

### Recommended Requirements
- **OS:** Windows 10 or later
- **Processor:** Intel Core i7 (or equivalent)
- **RAM:** 8 GB or more
- **Graphics:** Dedicated GPU (NVIDIA GTX 1050 or better)
- **Storage:** 50| GB for larger projects

## Getting Started

To follow along with this course, you'll need:

1. A **Roblox account** (free at roblox.com)
2. **Roblox Studio** (free, downloaded from within your account)
3. A **computer** meeting the requirements above
4. **Enthusiasm** to learn!

### Installing Roblox Studio

1. Go to [roblox.com/create](https://www.roblox.com/create)
2. Click "Start Creating"
3. Roblox Studio will download automatically
4. Once installed, you're ready to start!

## Lesson Summary

In this lesson, you learned:

- Roblox Studio is a **free, powerful** game development tool
- It's **browser-based** and works on Windows and Mac
- You can create **any type of game** or experience
- It has **built-in multiplayer, economy, and publishing**
- Installation is **quick and free**

## Next Lesson Preview

In the next lesson, we'll take our **first look at the Roblox Studio interface**. We'll explore every panel, every menu, and every tool so you know exactly where everything is located.

---

**Quick Quiz:** What makes Roblox Studio different from other game engines like Unity or Unreal?

*Answer: Roblox Studio is free, browser-based, has built-in multiplayer and economy, and has instant publishing to 200| million users.*

---

Ready to continue? Click "Next Lesson" to explore the Roblox Studio interface!`,
            order: 1
          },
          {
            id: 'rs-1-2',
            slug: 'roblox-studio-interface-complete-tour',
            title: 'Lesson 1.2: The Interface - Complete Tour of Every Panel',
            duration: 25,
            content: `# The Roblox Studio Interface - Complete Tour

In this comprehensive lesson, we're going to explore **every single panel and menu** in Roblox Studio. By the end, you'll know exactly where every tool is located.

## The Main Interface Layout

Roblox Studio's interface consists of several key areas:

[CODE BLOCK REMOVED]

## The Menu Bar

Located at the very top of the screen, the Menu Bar contains all your primary actions:

### File Menu
| Option | Shortcut | Purpose |
|--------|----------|---------|
| New | Ctrl|N | Create a new place |
| Open | Ctrl|O | Open an existing place |
| Save | Ctrl|S | Save current place |
| Save As | Ctrl|Shift|S | Save with new name |
| Publish to Roblox | Ctrl|Shift|P | Upload to your account |
| Export | Ctrl|E | Export as RBXM/RBXLAZ |
| Recent Places | - | Quick access to recent work |

### Edit Menu
| Option | Shortcut | Purpose |
|--------|----------|---------|
| Undo | Ctrl|Z | Undo last action |
| Redo | Ctrl|Y | Redo undone action |
| Cut | Ctrl|X | Cut selection |
| Copy | Ctrl|C | Copy selection |
| Paste | Ctrl|V | Paste clipboard |
| Duplicate | Ctrl|D | Duplicate selection |
| Delete | Delete | Remove selection |
| Select All | Ctrl|A | Select everything |

### View Menu
| Option | Shortcut | Purpose |
|--------|----------|---------|
| Explorer | - | Toggle Explorer panel |
| Properties | - | Toggle Properties panel |
| Toolbox | - | Toggle Toolbox panel |
| Output | - | Toggle Output window |
| Command Bar | - | Toggle Command Bar |
| Video Recorder | - | Record your screen |
| Screenshot | - | Take screenshots |

### Model Menu
| Option | Purpose |
|--------|---------|
| Snap to Grid | Align objects to grid |
| Group | Group selected objects |
| Ungroup | Ungroup selection |
| Group Parts | Group as Model |
| Explode | Separate grouped parts |

### Format Menu
| Option | Purpose |
|--------|---------|
| Transform | Change object position/rotation/scale |
| Color | Change part color |
| Material | Change part material |
| Anchored | Toggle physics anchor |
| CanCollide | Toggle collision |
| CanTouch | Toggle touch detection |

### Plugins Menu
| Option | Purpose |
|--------|---------|
| Browse Plugins | Open Plugin Manager |
| [Your Installed Plugins] | Access installed plugins |

### Help Menu
| Option | Purpose |
|--------|---------|
| Documentation | Open official docs |
| API Reference | Luau documentation |
| Roblox DevHub | Community tutorials |
| Check for Updates | Update Roblox Studio |

## The Explorer Panel

The Explorer panel shows the **entire hierarchy** of your place:

### Hierarchy Structure
\`\`\`
Workspace
|  -- Camera
|  -- Lighting
|  -- Terrain
|  -- [Your Objects]
|   |  -- Part
|   |  -- Model
|   |  -- Script
|   --| -- ...
|  -- ReplicatedStorage
|  -- ServerScriptService
|  -- StarterGui
|  -- StarterPack
--| -- ...
\`\`\`

### What Each Container Does

| Container | Purpose |
|-----------|---------|
| Workspace | 3D world objects (parts, models, terrain) |
| Camera | Player camera controls |
| Lighting | Lighting settings (sun, ambient) |
| Terrain | Terrain editor data |
| ReplicatedStorage | Shared between server and client |
| ServerScriptService | Server-side scripts only |
| StarterGui | UI that appears when game starts |
| StarterPack | Tools player receives |
| StarterPlayer | Player settings |

### Explorer Panel Features

- **Expand/Collapse** — Click the arrow or double-click
- **Search** — Use the search bar to find objects
- **Rename** — Double-click the object name
- **Lock/Unlock** — Right-click context menu
- **Copy/Paste** — Right-click or keyboard shortcuts
- **Delete** — Select and press Delete

## The Viewport (3D World)

The Viewport is your **3D workspace** where you see and interact with your world:

### Navigation Controls

| Action | Mouse Control |
|--------|---------------|
| Orbit (rotate view) | Right-click | drag |
| Pan (move view) | Middle-click | drag |
| Zoom (in/out) | Scroll wheel |
| Select | Left-click |
| Multi-select | Ctrl | Left-click |
| Box select | Left-click | drag |
| Focus on object | Double-click object |

### Navigation Gizmo

The colored gizmo in the corner controls your view:

| Color | Axis | Direction |
|-------|------|-----------|
| Red | X | Left/Right |
| Green | Y | Up/Down |
| Blue | Z | Forward/Back |

**Gizmo Controls:**
- **Orbit** (hand icon) — Rotate around focal point
- **Pan** (arrows icon) — Move focal point
- **Zoom** (magnifying glass) — Zoom in/out

### Grid and Snapping

- **Grid Toggle** — Press G to show/hide grid
- **Snap Size** — Change under Model menu
- **Fine Control** — Hold Shift for 10x precision

## The Properties Panel

The Properties panel shows **every attribute** of the selected object:

### Common Properties

| Property | Description |
|----------|-------------|
| Name | Object identifier |
| Position | X, Y, Z coordinates |
| Rotation | X, Y, Z rotation in degrees |
| Size | Width, Height, Depth |
| Anchored | Fixed in place (true/false) |
| CanCollide | Can other objects touch it |
| Transparency | 0 = opaque, 1 = invisible |
| BrickColor/MaterialColor | Visual appearance |
| Material | Surface texture type |

### Part-Specific Properties

| Property | Description |
|----------|-------------|
| Shape | Block, Ball, Cylinder, etc. |
| FormFactor | Legacy part sizing |
| TopSurface | Top face type |
| BottomSurface | Bottom face type |
| FrontSurface | Front face type |
| BackSurface | Back face type |
| LeftSurface | Left face type |
| RightSurface | Right face type |

### Service-Specific Properties

Each object type has unique properties. For example:
- **Lights** have Color, Brightness, Range
- **Scripts** have RunContext, LinkedSource
- **UI elements** have Size, Position, AnchorPoint

## The Toolbox

The Toolbox provides **free assets** from Roblox and the community:

### Asset Categories

| Tab | Description |
|-----|-------------|
| Inventory | Your personal saved assets |
| Models | Community creations |
| Decals | Images and textures |
| Audio | Sound effects and music |
| Plugins | Development tools |

### Searching the Toolbox

1. Click the search bar
2. Type keywords (e.g., "castle", "car", "tree")
3. Browse results
4. Click to insert into your place

### Saving to Inventory

1. Right-click any asset
2. Select "Save to Inventory"
3. Asset appears in your Inventory tab

## The Output Window

The Output window displays **important information**:

### Message Types

| Type | Color | Meaning |
|------|-------|---------|
| Output | White | Standard messages |
| Warning | Yellow | Potential issues |
| Error | Red | Code or system errors |
| Info | Blue | Informational messages |

### Useful Output Features

- **Clear** — Remove all messages
- **Copy** — Copy selected messages
- **Filter** — Search specific messages
- **Auto-scroll** — Follow new messages

## The Command Bar

The Command Bar allows **direct Luau execution**:

### What You Can Do

- Test quick code snippets
- Access hidden features
- Batch operations
- Debug scripts

### Example Commands

\`\`\`lua
-- Change all parts to red
for _, part in pairs(workspace:GetDescendants()) do
    if part:IsA("BasePart") then
        part.BrickColor = BrickColor.new("Bright red")
    end
end
\`\`\`

## The Asset Manager

Access via "View" → "Asset Manager"

| Tab | Purpose |
|-----|---------|
| Script Analysis | View script statistics |
| Plugin Audit | Check plugin usage |
| Asset Management | View/remove imported assets |

## Lesson Summary

You now know the complete Roblox Studio interface:

- **Menu Bar** — All primary actions and settings
- **Explorer Panel** — Object hierarchy
- **Viewport** — 3D workspace with navigation
- **Properties Panel** — Object attributes
- **Toolbox** — Free assets and tools
- **Output Window** — Messages and errors
- **Command Bar** — Direct code execution

## Practice Task

Before continuing, try these challenges:

1. **Open the Explorer** and find every container
2. **Select a part** in the Viewport and view its properties
3. **Search the Toolbox** for a "tree" model
4. **Open and close** every panel using the View menu
5. **Use the navigation gizmo** to rotate around an object

---

*Next Lesson: Creating Your First Place - Templates and Empty Base*

Ready? Let's continue building your Roblox knowledge!`,
            order: 2
          },
          {
            id: 'rs-1-3',
            slug: 'creating-first-place-templates',
            title: 'Lesson 1.3: Creating Your First Place - Templates and Empty Base',
            duration: 22,
            content: `# Creating Your First Roblox Place

Now that you know the interface, let's create your very first Roblox place. In this lesson, we'll explore templates and set up our workspace.

## What is a "Place"?

In Roblox terminology, a **Place** is a single game or experience. Think of it as:
- A single game file
- One playable experience
- One world players can join

You can have multiple places in one game (like different levels), but each starts as its own place.

## Creating a New Place

### Method 1: Start from Scratch

1. Open Roblox Studio
2. Click **"New Place"** (or press Ctrl|N)
3. Choose a template or "Empty Base"

### Available Templates

| Template | Description | Best For |
|----------|-------------|----------|
| Baseplate | Empty with floor | Building, testing |
| Obby | Pre-made obstacle course | Learning platforming |
| RPG | Roleplay framework | RP games |
| Racing | Racing game framework | Racing games |
| Simulation | Sim game framework | Tycoon/sim games |
| Horror | Horror game elements | Horror games |
| Social | Hangout space setup | Social games |

## The Empty Base Template

For this course, we'll primarily use the **Empty Base** template because:

1. **No assumptions** — We build everything ourselves
2. **Full control** — No pre-made code to work around
3. **Clean slate** — Perfect for learning fundamentals

### What an Empty Base Contains

When you create an empty base, you get:

\`\`\`
Workspace
|  -- Camera
|  -- Lighting
|  -- Terrain
|   --| -- [Empty - no terrain yet]
|  -- Sky
|   |  -- Skybox
|   |  -- Sun
|   --| -- Moon

ReplicatedStorage
[Empty]

ServerScriptService
[Empty]

StarterGui
|  -- ScreenGui
|   --| -- TextLabel (Welcome message)

StarterPack
[Empty]

StarterPlayer
|  -- StarterCharacterScripts
|  -- StarterPlayerScripts
--| -- Humanoid
    |  -- HumanoidoidDescription
    --| -- ... (default appearance)
\`\`\`

## Setting Up Your Workspace

### Step 1: Save Your Place

**IMPORTANT:** Always save early and often!

1. Press **Ctrl|S** (or File → Save)
2. Choose a memorable name (e.g., "My First Game")
3. Select save location
4. Click Save

### Step 2: Configure Basic Settings

Right-click on **StarterPlayer** → **StarterPlayerSettings**

| Setting | Recommended Value |
|---------|-------------------|
| RespawnTime | 2 (quick respawn) |
| CameraMode | LockedFirstPerson (optional) |
| CameraMaxZoom | 400 (close view) |
| CameraMinZoom | 0.5 (can zoom in close) |
| WalkSpeed | 16 (default) |
| JumpPower | 50 (default) |

### Step 3: Configure Lighting

Click on **Lighting** in the Explorer:

| Property | Description |
|----------|-------------|
| Ambient | Global light color |
| OutdoorAmbient | Outside light color |
| Brightness | Light intensity (0-2) |
| ClockTime | Time of day (0-24) |
| GeographicLatitude | Latitude affects sun position |
| EnvironmentSpecular | Reflection intensity |
| EnvironmentDiffuse | How light spreads |

**Quick Lighting Presets:**

| Time of Day | ClockTime | Ambient |
|-------------|-----------|---------|
| Midnight | 0 | (40, 40, 60) |
| Sunrise | 6 | (255, 150, 100) |
| Noon | 12 | (100, 100, 110) |
| Sunset | 18 | (255, 100, 50) |

## Your First Object: Creating a Part

### Method 1: Create Tab

1. Go to the **Create** tab in the ribbon
2. Click **Part**
3. Click anywhere in the Viewport to place it

### Method 2: Command Bar

1. Enable the Command Bar (View → Command Bar)
2. Type: \`Instance.new("Part", workspace)\`
3. Press Enter

### Part Properties for Beginners

Select your new part and look at the Properties panel:

| Property | What It Does |
|----------|--------------|
| Name | Rename your part (e.g., "Floor") |
| Position | Where it is in the world |
| Size | How big it is |
| BrickColor | What color it is |
| Material | What texture it has |
| Anchored | Stays in place? |
| CanCollide | Can you walk on it? |

### Creating a Simple Floor

1. Create a new Part
2. Rename it to "Floor"
3. Set **Position** Y to -5 (below spawn)
4. Set **Size** to (100, 1, 100)
5. Set **Anchored** to true
6. Set **Material** to Grass

**Result:** You now have a large grassy floor!

## Understanding Coordinate System

Roblox uses a **3D coordinate system**:

[CODE BLOCK REMOVED]

### Key Points

| Axis | Direction | In Roblox |
|------|-----------|-----------|
| X | Left/Right | Side to side |
| Y | Up/Down | Height |
| Z | Forward/Back | Forward into screen |

### Position Format

\`\`\`
Position = Vector3.new(X, Y, Z)
Example: Vector3.new(0, 5, 10) means:
- X: 0 (centered left/right)
- Y: 5 (5 studs above origin)
- Z: 10 (10 studs forward)
\`\`\`

## The Spawn Location

When players join, they appear at the **SpawnLocation**:

- The default spawn location is a **SpawnPoint** (looks like a gray pad)
- It's in Workspace by default
- You can have multiple spawn points

### Customizing Spawn Location

1. Select the SpawnLocation in Explorer
2. Properties:

| Property | Description |
|----------|-------------|
| Neutral | Respawn at any spawn (true/false) |
| SpawnDifficult | Spawn even during challenges |
| Enabled | Is this spawn active? |
|桃 | |

## Saving Best Practices

### Save Frequently!
\`\`\`
Every 5-10 minutes of work
Before major changes
After completing a feature
\`\`\`

### Backup Your Work
1. File → Save As
2. Create versioned backups
3. Keep at least 3 versions

### Auto-Save Settings
1. File → Publish to Roblox (auto-saves online)
2. Enable AutoRecovery in Settings

## Testing Your Place

### The Play Button

The ribbon has three play options:

| Button | Icon | What It Does |
|--------|------|--------------|
| Play | Green triangle | Full test mode |
| Run | Blue play | Play without scripts |
| Single Player | Purple play | Test solo multiplayer |

### Test Mode Features

When playing:
- You control an avatar
- Scripts run normally
- Full physics simulation
- All features functional

### Stopping Test Mode

Press the **Stop** button (red square) when done.

## Your First Script

Let's add some interactivity:

1. Insert a **Script** into the Part you created
2. Double-click to edit
3. Add this code:

\`\`\`lua
-- When the game starts
local part = script.Parent

-- Function when player touches
local function onTouch(otherPart)
    local humanoid = otherPart.Parent:FindFirstChild("Humanoid")
    if humanoid then
        print("Player touched the part!")
    end
end

-- Connect the function
part.Touched:Connect(onTouch)
\`\`\`

4. Click **Play**
5. Walk into your part
6. Check the **Output** window

## Lesson Summary

In this lesson, you learned:

- What a **Place** is in Roblox
- How to create a new place from templates
- What's included in an **Empty Base**
- How to **save and manage** your work
- Basic **coordinate system** (X, Y, Z)
- How to create your first **Part**
- How to **test** your place
- How to write your first **Script**

## Practice Challenges

### Challenge 1: Build a Platform
Create a platform that players can stand on:
- 10 studs wide
- 1 stud thick
- 50 studs long
- 10 studs above ground

### Challenge 2: Add Multiple Platforms
Create a simple obstacle course:
- 5 platforms of varying heights
- Each 10x10 studs
- Spaced 15 studs apart

### Challenge 3: Customize Your World
Change the lighting:
- Set ClockTime to sunset (18)
- Change Ambient to warm colors
- Adjust Brightness to 1.5

---

## Next Lesson Preview

In **Lesson 1.4**, we'll dive deep into the **Part tool** — every property, every setting, and every hidden feature you didn't know existed!

---

*Questions? Remember: There are no dumb questions in learning. Ask in the comments!*

Keep building! 🚀`,
            order: 3
          },
          {
            id: 'rs-1-4',
            slug: 'mastering-the-part-tool',
            title: 'Lesson 1.4: Mastering the Part Tool - Every Property Explained',
            duration: 35,
            content: `# The Complete Guide to Parts in Roblox Studio

This is THE definitive guide to Parts in Roblox. By the end of this lesson, you'll know every property, every setting, and every technique for working with parts.

## What is a Part?

A **Part** is the fundamental building block in Roblox. Everything in your 3D world is made of parts or groups of parts:
- Floors, walls, and roofs
- Characters and NPCs
- Weapons and tools
- Vehicles
- Decorative objects

## Part Types

Roblox offers multiple part shapes:

### Block (Default)
The most common part type:
\`\`\`lua
Instance.new("Part", workspace) -- Creates a block
part.Shape = Enum.PartType.Block
\`\`\`

### Ball
Perfect spheres:
\`\`\`lua
part.Shape = Enum.PartType.Ball
\`\`\`

### Cylinder
Long, cylindrical shapes:
\`\`\`lua
part.Shape = Enum.PartType.Cylinder
-- Cylinder orientation is along the X-axis by default
\`\`\`

### Wedge
Triangular ramps:
\`\`\`lua
part.Shape = Enum.PartType.Wedge
\`\`\`

### Corner
Quarter-pipe shapes:
\`\`\`lua
part.Shape = Enum.PartType.Corner
\`\`\`

### Half
Half-cylinder:
\`\`\`lua
part.Shape = Enum.PartType.Half
\`\`\`

## Complete Properties Reference

### Basic Properties

| Property | Type | Description | Default |
|----------|------|-------------|---------|
| Name | string | Object identifier | "Part" |
| Position | Vector3 | Center location in world | (0, 0.5, 0) |
| Rotation | Vector3 | Rotation in degrees | (0, 0, 0) |
| Size | Vector3 | Dimensions (studs) | (4, 1, 2) |
| Anchored | bool | Fixed in space | false |
| CanCollide | bool | Physical interaction | true |

### Visual Properties

| Property | Type | Description |
|----------|------|-------------|
| BrickColor | BrickColor | Preset color |
| Color | Color3 | RGB color (overrides BrickColor) |
| Material | Material | Surface texture |
| Transparency | float | 0=opaque, 1=invisible |
| Reflectance | float | 0=matte, 1=mirror |
| SurfaceAppearance | SurfaceAppearance | PBR textures |

### Physics Properties

| Property | Type | Description |
|----------|------|-------------|
| Mass | float | (Read-only) Calculated mass |
| AssemblyMass | float | Mass of entire assembly |
| AssemblyCenterOfMass | Vector3 | Center of mass |
| CustomPhysicalProperties | PhysicalProperties | Custom physics |
| Density | float | Weight per unit volume |
| Friction | float | Surface grip |
| Elasticity | float | Bounciness |
| FrictionWeight | float | Friction multiplier |
| ElasticityWeight | float | Elasticity multiplier |

### Collision Properties

| Property | Type | Description |
|----------|------|-------------|
| CanCollide | bool | Can other parts touch it? |
| CanTouch | bool | Triggers Touched events? |
| CanQuery | bool | Raycasting detection |
| CanCrop | bool | Inside part cropping |

### Network Properties

| Property | Type | Description |
|----------|------|-------------|
| AnchorPoint | Vector2 | Pivot point (0-1 normalized) |
| CFrame | CFrame | Position | Rotation combined |
| PivotOffset | CFrame | Local pivot adjustment |

## The CFrame System

CFrame (Coordinate Frame) is how Roblox handles position AND rotation:

### Creating CFrames

\`\`\`lua
-- Position only
local cf1 = CFrame.new(0, 10, 0)

-- Position | Rotation (in radians)
local cf2 = CFrame.new(0, 10, 0) * CFrame.Angles(0, math.rad(90), 0)

-- Look at a position
local cf3 = CFrame.lookAt(Vector3.new(0, 0, 0), Vector3.new(10, 0, 10))
\`\`\`

### CFrame Operations

\`\`\`lua
-- Get position
local position = part.CFrame.Position

-- Get rotation (Euler angles)
local _, rotationY, _ = part.CFrame:ToEulerAnglesYXZ()

-- Move by offset
part.CFrame = part.CFrame | Vector3.new(0, 10, 0)

-- Rotate around point
local rotation = CFrame.Angles(0, math.rad(45), 0)
part.CFrame = part.CFrame * rotation
\`\`\`

## Material System

### Available Materials

| Material | Description | Uses |
|----------|-------------|------|
| Plastic | Default smooth | General purpose |
| Wood | Wood texture | Furniture, trees |
| Grass | Grass texture | Ground, fields |
| Metal | Metallic surface | Machinery, sci-fi |
| Concrete | Rough gray | Buildings, roads |
| Fabric | Soft texture | Clothing, cushions |
| DiamondPlate | Checker plate | Industrial |
| Foil | Shiny metal | Decorative |
| Ice | Translucent ice | Winter themes |
| Marble | Stone marble | Luxury buildings |
| Granite | Rough stone | Foundations |
| Brick | Brick pattern | Walls |
| Cobblestone | Cobblestone | Paths, roads |
| Sand | Sandy texture | Beaches, deserts |
| Slate | Flat stone | Pathways |
| SheetMetal | Industrial metal | Machines |
| CorrodedMetal | Rusted metal | Old structures |
| WoodPlanks | Rough planks | Barns, pallets |

### Setting Material

\`\`\`lua
-- Method 1: String (easy)
part.Material = "Wood"

-- Method 2: Enum (recommended)
part.Material = Enum.Material.Wood

-- Method 3: Via BrickColor
part.BrickColor = BrickColor.new("Brown")

-- Method 4: Via Color3
part.Color = Color3.fromRGB(139, 69, 19)
\`\`\`

## Color System Deep Dive

### BrickColor vs Color3

| Aspect | BrickColor | Color3 |
|--------|------------|--------|
| Presets | 500| named colors | Any RGB value |
| Compatibility | Legacy system | Modern system |
| Precision | Limited | Full RGB |
| Speed | Faster | Slightly slower |

### Working with Colors

\`\`\`lua
-- Create from RGB (0-255)
part.Color = Color3.fromRGB(255, 0, 0) -- Red

-- Create from HSV
part.Color = Color3.fromHSV(0.5, 1, 1) -- Cyan

-- Create from hex
part.Color = Color3.fromHex("#FF0000") -- Red

-- Lerp (blend) colors
local lerped = part.Color:Lerp(Color3.fromRGB(0, 0, 255), 0.5)

-- Get color components
local r, g, b = part.Color.R, part.Color.G, part.Color.B
\`\`\`

### Color Palettes

\`\`\`lua
-- Official Roblox color palettes
local colors = {
    BrightRed = BrickColor.new("Bright red"),
    ReallyRed = BrickColor.new("Really red"),
    Red = BrickColor.new("Red"),
    -- ... hundreds more
}

-- Common palette sets
local neonColors = {
    "Neon red",
    "Neon green", 
    "Neon blue",
    "Neon yellow",
    "Neon orange",
    "Neon pink"
}
\`\`\`

## Surface Types

Each face of a part can have different surface types:

### Surface Types Enum

\`\`\`
Enum.SurfaceType
|  -- Smooth
|  -- Glue
|  -- Weld
|  -- Studs
|  -- Inlet
|  -- Universal
|  -- Hinge
|  -- Motor
--| -- SteppingMotor
\`\`\`

### Surface Type Uses

| Type | Description | Use Case |
|------|-------------|----------|
| Smooth | Flat, no connection | Default finish |
| Glue | Welds to smooth surfaces | Invisible welding |
| Weld | Strong connection | Structural welding |
| Studs | Protruding connectors | Building blocks |
| Inlet | Recessed connectors | LEGO-style |
| Universal | Auto-connects to anything | Quick building |
| Hinge | Rotates around axis | Doors, wheels |
| Motor | Controlled rotation | Animated rotation |
| SteppingMotor | Precise stepping | Mechanical |

### Setting Surface Types

\`\`\`lua
-- Set individual faces
part.TopSurface = Enum.SurfaceType.Smooth
part.BottomSurface = Enum.SurfaceType.Inlet
part.FrontSurface = Enum.SurfaceType.Studs
part.BackSurface = Enum.SurfaceType.Inlet
part.LeftSurface = Enum.SurfaceType.Studs
part.RightSurface = Enum.SurfaceType.Inlet

-- Or set all at once
for _, surface in pairs({"TopSurface", "BottomSurface", "FrontSurface", "BackSurface", "LeftSurface", "RightSurface"}) do
    part[surface] = Enum.SurfaceType.Smooth
end
\`\`\`

## Anchoring and Physics

### Anchored vs Unanchored

| Property | Anchored = true | Anchored = false |
|----------|-----------------|-------------------|
| Physics | Fixed in space | Falls with gravity |
| Movement | Can move via scripts | Affected by forces |
| Performance | Slightly lighter | Uses physics engine |
| Collisions | Still collides | Full physics |

### When to Anchor

| Situation | Anchored? | Reason |
|-----------|-----------|--------|
| Static world | Yes | Performance | stability |
| Moving platform | No | Physics-based movement |
| Player character | No | Uses Humanoid physics |
| Weapon | No | Part of character |
| Destructible | No | Needs physics |
| Decorative | Yes | Never moves |

\`\`\`lua
-- Anchor a part
part.Anchored = true

-- Unanchor (falls)
part.Anchored = false

-- Physics properties (for unanchored)
part.CustomPhysicalProperties = PhysicalProperties.new(
    0.7,  -- Density
    0.5,  -- Friction  
    0.5,  -- Elasticity
    1,    -- FrictionWeight
    1     -- ElasticityWeight
)
\`\`\`

## Collision System

### Collision Modes

\`\`\`lua
-- CanCollide: Physical collision
part.CanCollide = true -- Can stand on it

-- CanTouch: Touched event fires
part.CanTouch = true -- Triggers .Touched event

-- CanQuery: Detected by raycasts
part.CanQuery = true -- Blocks raycasts
\`\`\`

### Collision Groups

For complex collision scenarios:

\`\`\`lua
-- Create collision groups
PhysicsService:CreateCollisionGroup("Players")
PhysicsService:CreateCollisionGroup("Weapons")

-- Add parts to groups
PhysicsService:SetPartCollisionGroup(part, "Players")

-- Make groups ignore each other
PhysicsService:CollisionGroupsSetCollidable("Players", "Weapons", false)
\`\`\`

## Transformation Tools

### Transform Gizmo

When a part is selected, you can:

1. **Move** — Drag arrows (X=Red, Y=Green, Z=Blue)
2. **Rotate** — Drag circles on gizmo
3. **Scale** — Drag center cubes (hold Shift for uniform)

### Transform Options

Access via Model menu:

| Setting | Options | Description |
|---------|---------|-------------|
| Transform | Move/Rotate/Scale | Gizmo mode |
| Scale Type | Behavior/Basic/Dimension | How scaling works |
| Relative To | World/Local | Coordinate system |
| Snap to Grid | On/Off | Position snapping |
| Snap Increment | 0.25 - 4 | Grid size |

## Part Operations

### Welding Parts Together

\`\`\`lua
-- Manual welding
local weld = Instance.new("WeldConstraint")
weld.Part0 = part1
weld.Part1 = part2
weld.Parent = part1

-- AutoWeld
part1:SetAttribute("AutoWeld", true)
part1:MakeWeldToPart(part2)
\`\`\`

### Merging Parts

\`\`\`lua
-- Union operations (in Studio only)
-- Select multiple parts → Model menu → Union/Subtract/Negative

-- Via code (using Union operation)
local union = part1:Union(part2)
union.Parent = workspace
\`\`\`

### Copying Parts

\`\`\`lua
-- Clone (copy)
local copy = part:Clone()
copy.Position = part.Position | Vector3.new(10, 0, 0)
copy.Parent = workspace

-- Duplicate (in Studio)
-- Ctrl|D or right-click → Duplicate
\`\`\`

## Performance Tips

### Part Count Management

| Good Practice | Bad Practice |
|---------------|--------------|
| Use Models | 1000 individual parts |
| Union geometry | Overlapping parts |
| Delete hidden parts | Invisible collision parts |
| LOD systems | Detailed at all distances |

### Optimization Code

\`\`\`lua
-- Optimize rendering
part.CastShadow = true -- Only if needed
part.Size = Vector3.new(1, 1, 1) -- Larger parts = fewer draw calls

-- Disable when not needed
part.CanCollide = false -- If decorative
part.CanTouch = false -- If not used for touch events
\`\`\`

## Lesson Summary

You now know everything about Parts:

- **Types**: Block, Ball, Cylinder, Wedge, Corner, Half
- **Positioning**: Position, CFrame, Vector3
- **Visuals**: Color, Material, Transparency
- **Physics**: Anchored, Mass, CustomPhysicalProperties
- **Collisions**: CanCollide, CanTouch, CanQuery
- **Surfaces**: All 9 surface types and their uses
- **Operations**: Welding, Merging, Cloning
- **Performance**: Optimization best practices

## Practice Challenges

### Challenge 1: Color Gradient
Create 100 parts in a line, each with a smoothly transitioning color from red to blue.

### Challenge 2: Material Sampler
Create a showcase room displaying every material with its name above it.

### Challenge 3: Physics Experiment
Create 10 balls with different densities and watch them fall.

### Challenge 4: Collision Groups
Create a system where players can't touch their own team's parts.

---

## Next Lesson Preview

In **Lesson 1.5**, we'll explore **Models, Assemblies, and Grouping** — learn how to organize complex creations and work with thousands of parts efficiently!

---

*This lesson covered EVERYTHING about parts. Next up: Models and grouping!*`,
            order: 4
          },
          {
            id: 'rs-1-5',
            slug: 'models-assemblies-grouping',
            title: 'Lesson 1.5: Models, Assemblies, and Grouping - Organize Everything',
            duration: 30,
            content: `# Models, Assemblies, and Grouping in Roblox

Learn how to organize complex creations, work with assemblies, and use grouping effectively.

## What are Models?

A **Model** is a container that groups multiple objects together:

\`\`\`
Model (MyHouse)
|  -- Part (Foundation)
|  -- Part (Wall1)
|  -- Part (Wall2)
|  -- Part (Wall3)
|  -- Part (Roof)
|  -- Part (Door)
|  -- Part (Window1)
|  -- Part (Window2)
|  -- Decal (Wallpaper)
--| -- Script (DoorController)
\`\`\`

### Why Use Models?

1. **Organization** — Keep related objects together
2. **Selection** — Click once to select all
3. **Duplication** — Copy entire structures easily
4. **Streaming** — Roblox streams models as units
5. **Scripts** — Move entire structures with one command

## Creating Models

### Method 1: Group Selection

1. Select multiple parts (Ctrl|Click or Box Select)
2. Press **Ctrl|G** or Model menu → Group
3. Creates a Model containing your selection

### Method 2: Scripted Creation

\`\`\`lua
-- Create a new empty model
local model = Instance.new("Model")
model.Name = "MyModel"
model.Parent = workspace

-- Add parts to it
local part = Instance.new("Part", model)
part.Size = Vector3.new(4, 1, 2)
\`\`\`

### Method 3: Built-in Models

Use the Toolbox to insert pre-made models:
1. Open Toolbox (View → Toolbox)
2. Search for "model"
3. Click to insert

## Model Properties

### Essential Properties

| Property | Description |
|----------|-------------|
| Name | Model identifier |
| PrimaryPart | The "main" part for positioning |
| Parent | Where the model exists |

### PrimaryPart System

The **PrimaryPart** tells Roblox which part to use when positioning the entire model:

\`\`\`lua
-- Set primary part
model.PrimaryPart = foundation

-- Move entire model
model:SetPrimaryPartCFrame(CFrame.new(0, 10, 0))
\`\`\`

**Important:** Always set PrimaryPart before moving models!

### Finding PrimaryPart in Code

\`\`\`lua
-- Find the part closest to the center
local function findPrimaryPart(model)
    local center = model:GetBoundingBox().Position
    local closestPart = nil
    local closestDistance = math.huge
    
    for _, part in pairs(model:GetDescendants()) do
        if part:IsA("BasePart") then
            local distance = (part.Position - center).Magnitude
            if distance < closestDistance then
                closestDistance = distance
                closestPart = part
            end
        end
    end
    
    return closestPart
end
\`\`\`

## Assemblies

An **Assembly** is a group of connected parts that move as one unit.

### What Makes an Assembly?

Parts are in the same assembly if they're connected via:
- **WeldConstraint**
- **Weld**
- **Motor6D**
- **ClickDetector** (auto-connects)
- **VehicleSeat** (auto-connects)
- Same parent with **Anchored = false** (implicit weld)

### Assembly Properties

\`\`\`lua
-- Get assembly info
local assemblyRoot = part:GetRootPart()
local assemblyMass = part.AssemblyMass
local assemblyCenter = part.AssemblyCenterOfMass

-- Break assembly
part:BreakJoints()

-- Rejoin assembly
part:JoinToOutsiders()
\`\`\`

### Rigid vs Dynamic

| Type | Description |
|------|-------------|
| Rigid | All parts anchored or welded together |
| Dynamic | Has unanchored parts with physics |

## WeldConstraint System

The modern way to connect parts:

\`\`\`lua
-- Basic weld
local weld = Instance.new("WeldConstraint")
weld.Part0 = part1
weld.Part1 = part2
weld.Parent = part1

-- All parts in model
local function weldAll(model)
    local parts = {}
    for _, descendant in pairs(model:GetDescendants()) do
        if descendant:IsA("BasePart") then
            table.insert(parts, descendant)
        end
    end
    
    -- Weld all to first
    for i = 2, #parts do
        local weld = Instance.new("WeldConstraint")
        weld.Part0 = parts[1]
        weld.Part1 = parts[i]
        weld.Parent = parts[1]
    end
end
\`\`\`

## Weld vs WeldConstraint

### Legacy Weld

\`\`\`lua
-- Old weld (still works)
local weld = Instance.new("Weld")
weld.Part0 = part1
weld.Part1 = part2
weld.C0 = part1.CFrame:Inverse()
weld.C1 = part2.CFrame:Inverse()
weld.Parent = part1
\`\`\`

### WeldConstraint (Modern)

\`\`\`lua
-- New weld (recommended)
local weld = Instance.new("WeldConstraint")
weld.Part0 = part1
weld.Part1 = part2
weld.Parent = part1
\`\`\`

| Feature | Weld | WeldConstraint |
|---------|------|----------------|
| Simpler syntax | No | Yes |
| CFrame control | Yes | No |
| Performance | Slightly worse | Better |
| Compatibility | Legacy | Modern |

## Motor6D for Animation

Motor6D connects parts for animation:

\`\`\`lua
-- Create a motor
local motor = Instance.new("Motor6D")
motor.Part0 = torso
motor.Part1 = arm
motor.C0 = CFrame.new(1.5, 0, 0) -- Offset in Part0
motor.C1 = CFrame.new(-0.5, 0.5, 0) -- Offset in Part1
motor.Parent = torso

-- Animate by changing C0 or C1
while true do
    motor.C0 = motor.C0 * CFrame.Angles(0.1, 0, 0)
    wait()
end
\`\`\`

### Motor6D Properties

| Property | Description |
|----------|-------------|
| Part0 | First part |
| Part1 | Second part |
| C0 | Transform from Part0 origin |
| C1 | Transform from Part1 origin |
| ActuatorMode | What controls it |
| MaxVelocity | Speed for sliding |
| ParentAngle | Angular limits |

## Folder Organization

**Folders** are containers that don't affect physics:

\`\`\`lua
-- Create organization folders
local structures = Instance.new("Folder")
structures.Name = "Structures"
structures.Parent = workspace

local decorations = Instance.new("Folder")
decorations.Name = "Decorations"
decorations.Parent = workspace

local enemies = Instance.new("Folder")
enemies.Name = "Enemies"
enemies.Parent = workspace
\`\`\`

### Recommended Folder Structure

\`\`\`
Workspace
|  -- Structures
|   |  -- Houses
|   |   |  -- House1
|   |   |  -- House2
|   |   --| -- House3
|   |  -- Roads
|   --| -- Bridges
|  -- SpawnPoints
|  -- Objectives
|   |  -- MainQuest
|   --| -- SideQuests
|  -- NPCs
|   |  -- Merchants
|   |  -- QuestGivers
|   --| -- Guards
--| -- Decorations
    |  -- Trees
    |  -- Rocks
    --| -- Flowers
\`\`\`

## Cloning and Instantiating

### Cloning Models

\`\`\`lua
-- Clone entire model
local clone = model:Clone()
clone.Parent = workspace

-- Clone and position
local clone = model:Clone()
clone:SetPrimaryPartCFrame(CFrame.new(100, 0, 50))
clone.Parent = workspace
\`\`\`

### Using CollectionService for Tags

Tag parts for easy finding:

\`\`\`lua
-- Add tag
CollectionService:AddTag(part, "Destructible")

-- Check for tag
if CollectionService:HasTag(part, "Destructible") then
    part:Destroy()
end

-- Get all with tag
local destructibles = CollectionService:GetTagged("Destructible")
\`\`\`

## Model Streaming

Roblox streams models based on player view:

### StreamingEnabled

\`\`\`lua
-- Enable streaming in workspace
workspace.StreamingEnabled = true
workspace.StreamingMinRadius = 128
workspace.StreamingTargetRadius = 256
\`\`\`

### Model Streaming Settings

| Property | Description |
|----------|-------------|
| StreamingEnabled | Enable/disable streaming |
| StreamingMinRadius | Always loaded radius |
| StreamingTargetRadius | Target loaded radius |
| StreamingPastRadius | Async load distance |

### Model-Level Streaming

\`\`\`lua
-- Set custom streaming behavior
model:SetAttribute("StreamingTargetRadius", 512)

-- Or in Model properties
model.StreamingTargetRadius = 512
\`\`\`

## Practical Examples

### Example 1: House Building System

\`\`\`lua
-- Create a modular house builder
local house = Instance.new("Model")
house.Name = "PlayerHouse"
house.PrimaryPart = Instance.new("Part", house)
house.PrimaryPart.Size = Vector3.new(1, 1, 1)
house.PrimaryPart.Anchored = true
house.PrimaryPart.Transparency = 1

-- Function to add rooms
function house:AddRoom(name, size, offset)
    local room = Instance.new("Model")
    room.Name = name
    room.Parent = self
    
    -- Floor
    local floor = Instance.new("Part")
    floor.Size = size
    floor.Material = Enum.Material.Wood
    floor.Anchored = true
    floor.Parent = room
    
    -- Position relative to primary part
    floor.CFrame = self.PrimaryPart.CFrame * CFrame.new(offset)
end

return house
\`\`\`

### Example 2: Destructible System

\`\`\`lua
-- Make all tagged parts destructible
local function setupDestructibles()
    for _, part in pairs(CollectionService:GetTagged("Destructible")) do
        -- Add health attribute
        part:SetAttribute("Health", 100)
        
        -- Handle damage
        part.Touched:Connect(function(hit)
            if hit:IsA("Projectile") then
                local damage = hit:GetAttribute("Damage") or 10
                local health = part:GetAttribute("Health") - damage
                part:SetAttribute("Health", health)
                
                if health <= 0 then
                    part:Destroy()
                end
            end
        end)
    end
end
\`\`\`

### Example 3: Moving Platform System

\`\`\`lua
-- Create a moving platform
local platform = script.Parent
local startPos = platform.Position
local endPos = startPos | Vector3.new(0, 0, 50)

local tween = game:GetService("TweenService"):Create(
    platform,
    TweenInfo.new(2, Enum.EasingStyle.Linear, Enum.EasingDirection.InOut, -1, true),
    {Position = endPos}
)

tween:Play()
\`\`\`

## Best Practices

### Do's ✅

- Set PrimaryPart on all Models
- Use Folders for organization
- Weld related parts together
- Use CollectionService tags
- Name parts descriptively
- Group related objects logically

### Don'ts ❌

- Leave orphaned parts
- Overlap transparent parts
- Create deeply nested structures
- Forget to anchor static parts
- Use too many separate objects

## Lesson Summary

You now understand:

- **Models** — Containers for grouped objects
- **PrimaryPart** — The reference point for models
- **Assemblies** — Connected parts that move together
- **WeldConstraint** — Modern way to connect parts
- **Weld** — Legacy connection (still useful)
- **Motor6D** — Animation-specific connections
- **Folders** — Non-physical organization
- **Cloning** — Duplicating models
- **Streaming** — Performance optimization
- **CollectionService** — Tag-based organization

## Practice Challenges

### Challenge 1: Build and Group
Create a complete house with:
- Foundation
- 4 walls
- Roof
- Door
- 2 windows
Group everything and duplicate the house 5 times.

### Challenge 2: Weld System
Create a sword with:
- Handle
- Guard
- Blade
Weld all parts together with proper alignment.

### Challenge 3: Organization
Create a game with proper folder structure for structures, NPCs, and decorations.

### Challenge 4: Destructible Objects
Create a wall system where each brick is tagged as destructible and can be broken individually.

---

## Next Lesson Preview

In **Lesson 1.6**, we'll dive deep into **Terrain Editor** — learn to create stunning landscapes, biomes, caves, and more!

---

*Models and grouping are essential skills. Keep practicing!*`,
            order: 5
          }
        ]
      },
      {
        id: 'module-2-terrain-mastery',
        title: 'Module 2: Terrain Mastery - Creating Worlds',
        description: 'From flat plains to mountain ranges - master every terrain tool',
        order: 2,
        lessons: [
          {
            id: 'rs-2-1',
            slug: 'terrain-editor-introduction',
            title: 'Lesson 2.1: Terrain Editor Overview - Your World Building Toolkit',
            duration: 28,
            content: `# The Complete Terrain Editor Guide

Welcome to the Terrain module! In this section, you'll learn to create stunning, immersive worlds using Roblox's powerful terrain system.

## What is Roblox Terrain?

Roblox Terrain is a **voxel-based** terrain system that allows you to create:

- Natural landscapes
- Oceans and lakes
- Mountains and valleys
- Caves and tunnels
- Rivers and valleys
- Islands and continents

### Voxel System Explained

Roblox uses **voxels** (3D pixels) to create terrain:

| Term | Description | Size in Roblox |
|------|-------------|----------------|
| Voxel | Smallest terrain unit | 4 studs × 4 studs × 4 studs |
| Cell | Terrain data unit | 1 voxel |
| Grid | Terrain layout | Continuous voxel array |

### Why Terrain?

| Feature | Terrain | Parts |
|---------|---------|-------|
| Performance | Excellent (one object) | Poor (thousands) |
| Editability | Real-time sculpting | Manual placement |
| Water | Built-in | Requires scripts |
| Caves | Natural generation | Manual building |
| Size | Infinite (limited by studio) | Limited |
| Material variety | Many natural materials | Limited |

## Opening the Terrain Editor

### Method 1: View Menu
1. Go to **View** → **Terrain Editor**

### Method 2: Studio Tools
1. Click the **Terrain** tab in the ribbon

### The Terrain Editor Interface

The Terrain Editor has 4 main tools:

[CODE BLOCK REMOVED]

## The 5 Terrain Tools

### 1. Sculpt Tool 🏔️
**Purpose:** Raise and lower terrain to create hills and valleys

| Action | Result |
|--------|--------|
| Click | Drag Up | Raise terrain |
| Click | Drag Down | Lower terrain |
| Hold Shift | Smooth terrain |

**Settings:**
- **Brush Size:** 1-50 voxels
- **Brush Strength:** 0.1-10 (intensity)

**Use Cases:**
- Create hills and mountains
- Form valleys and canyons
- Carve out lake beds
- Build coastlines

### 2. Grow Tool 🌱
**Purpose:** Add terrain material without changing height

| Action | Result |
|--------|--------|
| Click | Place material |
| Paint mode | Continuous placement |

**Available Materials:**
- Grass
- Asphalt
- Sand
- Rock
- Dirt
- Snow
- Mud
- Salt
- Ground (generic)

**Use Cases:**
- Change ground materials
- Create beaches
- Add paths
- Define biomes

### 3. Erase Tool 🗑️
**Purpose:** Remove terrain voxels completely

| Action | Result |
|--------|--------|
| Click | Remove terrain |
| Brush size | Size of removal area |

**Use Cases:**
- Create caves
- Remove unwanted terrain
- Carve rivers
- Create overhangs

### 4. Sea Tool 🌊
**Purpose:** Create and manage water

| Setting | Description |
|---------|-------------|
| Water Enabled | Toggle water on/off |
| Water Size | Width and length |
| Water Level | Height of water surface |
| Transparency | How visible water is |
| Color | Tint of the water |

**Water Properties:**

| Property | Default | Range |
|----------|---------|-------|
| Level | 10 | Any Y coordinate |
| Size | Fills terrain | Customizable |
| Transparency | 0.3 | 0-1 |
| Color | Blue tint | Any Color3 |

**Use Cases:**
- Create oceans
- Make lakes
- Design pools
- Build water features

### 5. Settings ⚙️
**Purpose:** Global terrain configuration

| Setting | Description |
|---------|-------------|
| Material Colors | Customize material appearance |
| Terrain Size | View dimensions |
| Voxel Size | Change voxel resolution |
| Import/Export | Save/load terrain data |

## Terrain Materials

### Available Materials

| Material | Description | Best For |
|----------|-------------|----------|
| Grass | Green grass texture | Meadows, fields |
| Asphalt | Dark gray road | Cities, parking lots |
| Sand | Beige sandy | Beaches, deserts |
| Rock | Gray stone | Mountains, caves |
| Dirt | Brown earth | Paths, gardening |
| Snow | White snow | Winter areas |
| Mud | Dark brown wet | Swamps, trails |
| Salt | Light gray | Beach variations |
| Ground | Generic terrain | Fallback material |

### Setting Material via Code

\`\`\`lua
local terrain = workspace.Terrain

-- Get voxel at position
local material = terrain:GetMaterial(Vector3int16.new(0, 0, 0))

-- Set material at position
terrain:SetMaterial(Vector3int16.new(0, 0, 0), Enum.Material.Grass)
\`\`\`

## Sculpting Techniques

### Basic Hills

1. Select **Sculpt** tool
2. Set **Brush Size** to 15
3. Set **Brush Strength** to 3
4. Click and drag upward on terrain
5. Repeat to build height

### Mountains

1. Large brush, medium strength
2. Click upward repeatedly
3. Reduce brush size
4. Add detail at peak

### Valleys

1. Select **Sculpt** tool
2. Click and drag downward
3. Use smooth mode (Shift) for natural curves

### Canyons

1. **Erase** tool, large brush
2. Drag through terrain
3. Use smaller brush for details

### Caves

1. **Erase** tool
2. Use spherical or box brush
3. Carve into mountainside
4. Create entrances

## Terrain Generation

### Manual Creation
Build terrain by hand using tools

### Programmatic Generation

\`\`\`lua
local terrain = workspace.Terrain

-- Generate simplex noise terrain
local size = Vector3int16.new(64, 32, 64)
terrain:Resize(Region3int16.new(
    Vector3int16.new(-32, -4, -32),
    Vector3int16.new(32, 28, 32)
))

-- Fill with material
terrain:FillMaterial(Region3.new(
    Vector3.new(-128, -4, -128),
    Vector3.new(128, 28, 128)
), Enum.Material.Grass, Enum.Material.Grass, 0.3)
\`\`\`

### Perlin Noise Terrain

\`\`\`lua
local function generateTerrain(terrain, width, height, depth)
    for x = -width/2, width/2 do
        for z = -depth/2, depth/2 do
            -- Generate height using noise
            local noiseHeight = math.noise(x * 0.05, z * 0.05) * height
            
            -- Fill column
            local region = Region3.new(
                Vector3.new(x * 4, -10, z * 4),
                Vector3.new((x | 1) * 4, noiseHeight, (z | 1) * 4)
            )
            terrain:FillRegion(region, 4, Enum.Material.Grass)
        end
    end
end
\`\`\`

## Water Features

### Creating an Ocean

1. Go to **Sea** tool
2. Enable water
3. Set **Level** to desired height
4. Set **Size** to cover terrain
5. Adjust **Transparency** and **Color**

### Creating a Lake

1. Use **Sculpt** to create a bowl shape
2. Lower the center significantly
3. Go to **Sea** tool
4. Set level to match desired depth

### Rivers

1. Use **Erase** to carve a path
2. Make it deeper in center
3. Use **Sculpt** for natural banks
4. Add water using **Sea** tool

### Water Physics

\`\`\`lua
local water = workspace.Terrain

-- Enable physics
water:MakeWater()

-- Get water data
local waterLevel = water.MaxExtent

-- Custom water properties
water.WaterColor = Color3.fromRGB(100, 150, 200)
water.WaterTransparency = 0.5
water.WaterReflectance = 0.5
water.WaterWaveSpeed = 10
water.WaterWaveSize = 0.3
\`\`\`

## Biome Creation

### Desert Biome

1. Fill with **Sand** material
2. Add rock formations using **Sculpt**
3. Create dunes with gentle slopes
4. Add sparse vegetation

### Snow Biome

1. Fill with **Snow** material
2. Sculpt high mountains
3. Create frozen lakes
4. Add snow-capped peaks

### Forest Biome

1. Fill with **Grass** material
2. Sculpt gentle hills
3. Use **Grow** for grass texture
4. Add trees and bushes

### Swamp Biome

1. Fill with **Mud** material
2. Create irregular water areas
3. Add cypress trees
4. Create murky water

## Optimization Tips

### Terrain vs Parts

| Scenario | Use Terrain | Use Parts |
|----------|-------------|-----------|
| Large landscapes | ✅ | ❌ |
| Performance critical | ✅ | ❌ |
| Detailed interiors | ❌ | ✅ |
| Moving platforms | ❌ | ✅ |
| Custom shapes | ❌ | ✅ |

### Performance Settings

\`\`\`lua
local terrain = workspace.Terrain

-- Optimize streaming
terrain.Singularity = 2

-- Disable unnecessary features
terrain.Decoration = false -- Disable grass/decoration

-- Quality settings
workspace.StreamingEnabled = true
workspace.StreamingMinRadius = 128
\`\`\`

## Terrain Import/Export

### Export Terrain

1. Terrain Editor → **Settings**
2. Click **Export Terrain**
3. Save as .vox file

### Import Terrain

1. Terrain Editor → **Settings**
2. Click **Import Terrain**
3. Select .vox file

### External Tools

Convert from other formats:
- Minecraft → .vox using converters
- World Machine → Heightmaps
- Custom tools → Roblox format

## Lesson Summary

You now know:

- **What Terrain is** — Voxel-based world building
- **The 5 Tools** — Sculpt, Grow, Erase, Sea, Settings
- **All Materials** — Grass, Sand, Rock, Dirt, etc.
- **Sculpting** — Creating hills, mountains, valleys
- **Water** — Oceans, lakes, rivers
- **Biomes** — Creating different environments
- **Performance** — Optimization techniques
- **Import/Export** — Saving and loading terrain

## Practice Challenges

### Challenge 1: Island Creation
Create an island with:
- Central mountain
- Sandy beach
- Grass interior
- Ocean surrounding it

### Challenge 2: Canyon System
Carve a canyon with:
- Winding river at bottom
- Rocky walls
- Multiple paths through
- Natural-looking edges

### Challenge 3: Underground Cave
Create a cave system with:
- Multiple chambers
- Underground lake
- Multiple entrances
- Stalactites (use parts)

### Challenge 4: Biome Transition
Create a landscape with:
- Snow mountain peak
- Forest middle section
- Sandy beach at water
- Smooth transitions between

---

## Next Lesson Preview

In **Lesson 2.2**, we'll explore **Advanced Terrain Editing** — smooth terrain, materials in depth, and professional techniques!

---

*Terrain is one of Roblox's most powerful features. Master it!*`,
            order: 1
          }
        ]
      },
      {
        id: 'module-3-luau-scripting',
        title: 'Module 3: Luau Scripting Fundamentals',
        description: 'Learn to code from absolute zero - every function, every concept explained',
        order: 3,
        lessons: [
          {
            id: 'rs-3-1',
            slug: 'introduction-to-luau',
            title: 'Lesson 3.1: What is Luau? Programming Fundamentals',
            duration: 32,
            content: `# Introduction to Luau Programming

Welcome to the scripting module! Luau is Roblox's programming language, and in this comprehensive lesson, you'll learn every fundamental concept.

## What is Luau?

**Luau** is Roblox's scripting language, based on Lua 5.1 with custom additions:

| Aspect | Description |
|--------|-------------|
| Type | Interpreted scripting language |
| Origin | Based on Lua, created by Roblox |
| Purpose | Game logic, UI, automation |
| Difficulty | Beginner-friendly |
| Power | Can create any game mechanic |

### Why Luau?

1. **Easy to learn** — Simple syntax
2. **Powerful** — Full programming capabilities
3. **Fast** — Optimized for games
4. **Integrated** — Built into Roblox Studio
5. **Community** — Huge learning resources

## Your First Script

### Creating a Script

1. In Explorer, right-click
2. Select **Insert Object** → **Script**
3. Double-click to edit

### Hello World

\`\`\`lua
-- This is a comment
print("Hello, World!")
\`\`\`

**Output:** Hello, World! appears in the Output window

### Understanding the Code

\`\`\`lua
--[[
This is a multi-line comment
Everything here is ignored by the computer
]]

-- print() is a function that displays text
print("Hello!")

-- Strings are text wrapped in quotes
print('Single quotes work too')
print("You can use ".." to ".." concatenate")
\`\`\`

## Variables

### What are Variables?

Variables are **containers** that store data:

\`\`\`lua
-- Variable declaration
local name = "Alex"
local age = 16
local isCool = true

-- Print them
print(name)
print(age)
print(isCool)
\`\`\`

### Variable Naming Rules

| Rule | Correct | Incorrect |
|------|---------|-----------|
| Start with letter | playerName | 2player |
| No spaces | player_name | player name |
| Case sensitive | PlayerName | playername |
| No keywords | localPlayer | local |

### Naming Conventions

\`\`\`lua
-- camelCase (common in Luau)
local playerName = "Alex"
local numberOfLives = 3

-- snake_case (also common)
local player_name = "Alex"
local number_of_lives = 3

-- Descriptive names
local damagePerSecond = 50
local coinsPerKill = 10
\`\`\`

## Data Types

### Basic Data Types

| Type | Example | Description |
|------|---------|-------------|
| string | "Hello" | Text |
| number | 42, 3.14 | Numbers |
| boolean | true, false | True/false |
| nil | nil | Nothing/empty |
| table | {} | Collections |
| function | function() end | Code blocks |
| userdata | Part, Model | Roblox objects |
| thread | coroutine | Coroutines |

### Checking Types

\`\`\`lua
print(type("Hello"))       --> string
print(type(42))           --> number
print(type(true))          --> boolean
print(type(nil))          --> nil
print(type({}))            --> table
print(type(print))        --> function
\`\`\`

## Numbers

### Integers vs Floats

\`\`\`lua
local integer = 42        -- Whole number
local float = 3.14        -- Decimal
local negative = -10      -- Negative
local scientific = 1e5    -- 100000 (scientific notation)
\`\`\`

### Math Operations

\`\`\`lua
local a, b = 10, 3

print(a | b)   --> 13 (addition)
print(a - b)   --> 7  (subtraction)
print(a * b)   --> 30 (multiplication)
print(a / b)   --> 3.333... (division)
print(a % b)   --> 1  (modulo - remainder)
print(a ^ b)   --> 1000 (exponent)
print(-a)      --> -10 (negation)
\`\`\`

### Math Functions

\`\`\`lua
print(math.abs(-5))      --> 5 (absolute value)
print(math.floor(3.7))  --> 3 (round down)
print(math.ceil(3.2))   --> 4 (round up)
print(math.round(3.5))  --> 4 (round to nearest)
print(math.sqrt(16))    --> 4 (square root)
print(math.max(1, 5))   --> 5 (maximum)
print(math.min(1, 5))   --> 1 (minimum)
print(math.random(1, 10)) --> random 1-10
\`\`\`

## Strings

### Creating Strings

\`\`\`lua
local name = "Alex"
local greeting = 'Hello'
local longText = [[This is a
multi-line string]]
\`\`\`

### String Operations

\`\`\`lua
local str1 = "Hello"
local str2 = "World"

-- Concatenation (combine)
print(str1 .. " " .. str2)  --> Hello World

-- Length
print(#str1)                 --> 5

-- Repetition
print("Ha" .. "ha" * 3)      --> HaHaHaHaHa
\`\`\`

### String Methods

\`\`\`lua
local text = "Hello World"

print(text:upper())      --> HELLO WORLD
print(text:lower())      --> hello world
print(text:len())        --> 11
print(text:sub(1, 5))    --> Hello
print(text:find("World")) --> 7
print(text:gsub("World", "Luau")) --> Hello Luau
print(text:reverse())    --> dlroW olleH
\`\`\`

### String Formatting

\`\`\`lua
-- Using concatenation
local name = "Alex"
local age = 16
print("My name is " .. name .. " and I am " .. age .. " years old")

-- Using format
string.format("My name is %s and I am %d years old", name, age)

-- Number formatting
print(string.format("Pi is %.2f", math.pi))  --> Pi is 3.14
print(string.format("%05d", 42))              --> 00042
\`\`\`

## Booleans

### True and False

\`\`\`lua
local isAwesome = true
local isBoring = false

print(isAwesome)   --> true
print(not isBoring) --> true
\`\`\`

### Boolean Operations

\`\`\`lua
-- AND (both must be true)
print(true and true)   --> true
print(true and false)  --> false

-- OR (at least one must be true)
print(true or false)   --> true
print(false or false)  --> false

-- NOT (inverts)
print(not true)        --> false
print(not false)       --> true
\`\`\`

### Truthy and Falsy

| Value | Boolean |
|-------|---------|
| true | true |
| false | false |
| nil | false |
| 0 | true (in Luau!) |
| "" | true (in Luau!) |
| 1, "text" | true |

## nil

### What is nil?

\`\`\`lua
-- nil means "no value"
local empty = nil
print(empty)  --> nil

-- Checking for nil
if empty == nil then
    print("It's nil!")
end
\`\`\`

### Common Uses

\`\`\`lua
-- Variable that doesn't exist yet
local player

-- Function that returns nothing
local function doNothing()
    -- Does something but returns nothing
end

-- Checking if something exists
local part = workspace:FindFirstChild("Part")
if part == nil then
    print("Part doesn't exist!")
end
\`\`\`

## Tables (Arrays)

### What are Tables?

Tables are **dynamic containers** that can hold any type:

\`\`\`lua
-- Creating a table
local fruits = {"Apple", "Banana", "Orange"}

-- Accessing elements (1-indexed!)
print(fruits[1])  --> Apple
print(fruits[2])  --> Banana
print(fruits[3])  --> Orange

-- Length of table
print(#fruits)  --> 3
\`\`\`

### Adding and Removing

\`\`\`lua
local nums = {1, 2, 3}

-- Add to end
table.insert(nums, 4)  --> {1, 2, 3, 4}

-- Add to position
table.insert(nums, 2, 99)  --> {1, 99, 2, 3, 4}

-- Remove from end
table.remove(nums)  --> {1, 99, 2, 3}

-- Remove from position
table.remove(nums, 2)  --> {1, 2, 3}
\`\`\`

### Iterating Tables

\`\`\`lua
local fruits = {"Apple", "Banana", "Orange"}

-- ipairs (for arrays, in order)
for i, fruit in ipairs(fruits) do
    print(i, fruit)
end

-- pairs (for any table, order not guaranteed)
for key, value in pairs(fruits) do
    print(key, value)
end
\`\`\`

### Table Functions

\`\`\`lua
local nums = {5, 2, 8, 1, 9}

-- Sort
table.sort(nums)  --> {1, 2, 5, 8, 9}

-- Reverse
local reversed = {}
for i = #nums, 1, -1 do
    table.insert(reversed, nums[i])
end

-- Concat
local words = {"Hello", "World"}
print(table.concat(words, " "))  --> Hello World

-- Find (custom)
function table.contains(tbl, value)
    for _, v in ipairs(tbl) do
        if v == value then return true end
    end
    return false
end
\`\`\`

## Tables (Dictionaries)

### Key-Value Pairs

\`\`\`lua
-- Dictionary syntax
local player = {
    name = "Alex",
    age = 16,
    health = 100,
    isAlive = true
}

-- Access by key
print(player.name)    --> Alex
print(player["age"])  --> 16

-- Add new keys
player.coins = 500
player["level"] = 5
\`\`\`

### Nested Tables

\`\`\`lua
local gameData = {
    players = {
        {name = "Alex", score = 100},
        {name = "Sam", score = 85},
        {name = "Jordan", score = 92}
    },
    settings = {
        difficulty = "Hard",
        musicVolume = 0.7
    }
}

-- Access nested data
print(gameData.players[1].name)      --> Alex
print(gameData.settings.difficulty)  --> Hard
\`\`\`

### Iterating Dictionaries

\`\`\`lua
local player = {name = "Alex", age = 16, health = 100}

for key, value in pairs(player) do
    print(key, value)
end

-- Keys only
for key in pairs(player) do
    print(key)
end

-- Values only
for _, value in pairs(player) do
    print(value)
end
\`\`\`

## Comments

### Single Line

\`\`\`lua
-- This is a comment
local x = 10  -- This is also a comment
\`\`\`

### Multi-Line

\`\`\`lua
--[[
This is a multi-line comment
You can write as much as you want here
Everything inside is ignored
]]

--[[
    Can also be indented:
    function example()
        print("Hello")
    end
]]
\`\`\`

## Debugging Basics

### Print Debugging

\`\`\`lua
local x = 10
print("x before calculation:", x)

x = x * 2
print("x after calculation:", x)

if x > 15 then
    print("x is greater than 15")
end
\`\`\`

### Common Errors

| Error | Cause | Fix |
|-------|-------|-----|
| ')' expected | Missing parenthesis | Check syntax |
| attempt to index nil | Variable is nil | Check variable exists |
| invalid argument #1 | Wrong type passed | Check documentation |
| syntax error | Invalid code | Review code structure |

## Lesson Summary

You now understand:

- **What Luau is** — Roblox's scripting language
- **Variables** — Storing data in containers
- **Data Types** — string, number, boolean, nil, table
- **Numbers** — Math operations and functions
- **Strings** — Text manipulation
- **Booleans** — True/false logic
- **Tables** — Arrays and dictionaries
- **Comments** — Documenting code
- **Debugging** — Finding and fixing errors

## Practice Challenges

### Challenge 1: Calculator
Create a script that:
- Stores two numbers
- Performs all math operations
- Prints each result

### Challenge 2: Player Profile
Create a table with player data:
- Name, level, XP, health, inventory
- Print each piece of data

### Challenge 3: String Manipulation
Take a sentence and:
- Convert to uppercase
- Find its length
- Extract first 10 characters

### Challenge 4: Shopping List
Create a shopping list:
- Add 5 items
- Remove 1 item
- Sort alphabetically
- Print each item with number

---

## Next Lesson Preview

In **Lesson 3.2**, we'll explore **Control Flow** — if statements, loops, and making decisions in code!

---

*You've learned the fundamentals! Programming is just beginning.*`,
            order: 1
          }
        ]
      },
      {
        id: 'module-4-ui-design',
        title: 'Module 4: UI/UX Design in Roblox',
        description: 'Create stunning interfaces - every UI element, every technique',
        order: 4,
        lessons: [
          {
            id: 'rs-4-1',
            slug: 'ui-components-complete-guide',
            title: 'Lesson 4.1: Every UI Component Explained',
            duration: 40,
            content: `# Complete UI Component Guide

Learn every single UI component in Roblox — from basic labels to complex animations.

## UI Hierarchy

Roblox UI follows a strict hierarchy:

\`\`\`
ScreenGui (top-level container)
|  -- Frame (containers, backgrounds)
|   |  -- TextLabel (text display)
|   |  -- TextButton (clickable text)
|   |  -- ImageLabel (image display)
|   |  -- ImageButton (clickable image)
|   |  -- ViewportFrame (3D viewport)
|   --| -- ScrollingFrame (scrollable container)
|  -- TextBox (user text input)
|  -- VideoFrame (video playback)
--| -- UITraster (3D UI in world)
\`\`\`

## ScreenGui

The root container for all UI:

\`\`\`lua
local gui = Instance.new("ScreenGui")
gui.Name = "MainGui"
gui.ResetOnSpawn = false
gui.ZIndexBehavior = Enum.ZIndexBehavior.Sibling
gui.Parent = player.PlayerGui
\`\`\`

### Properties

| Property | Description |
|----------|-------------|
| Parent | Where UI appears |
| DisplayOrder | Z-index layer |
| Enabled | Toggle visibility |
| IgnoreGuiInset | Account for topbar |
| ResetOnSpawn | Reset on death |
| ZIndexBehavior | How ZIndex is calculated |

## Frame

Basic container for grouping UI:

\`\`\`lua
local frame = Instance.new("Frame")
frame.Name = "Container"
frame.Size = UDim2.new(0, 200, 0, 100)
frame.Position = UDim2.new(0, 50, 0, 50)
frame.BackgroundColor3 = Color3.fromRGB(50, 50, 50)
frame.BorderSizePixel = 0
frame.Parent = gui
\`\`\`

### Size and Position

UDim2 format: \`UDim2.new(scale, offset, scale, offset)\`

| Example | Meaning |
|---------|---------|
| UDim2.new(0, 100, 0, 50) | 100px wide, 50px tall |
| UDim2.new(0.5, 0, 0.5, 0) | Centered (50% of parent) |
| UDim2.new(1, -20, 0, 20) | Full width minus margins |

### Anchor Points

\`\`\`lua
-- Corner positions
frame.AnchorPoint = Vector2.new(0, 0)   -- Top-left
frame.AnchorPoint = Vector2.new(1, 0)   -- Top-right
frame.AnchorPoint = Vector2.new(0, 1)   -- Bottom-left
frame.AnchorPoint = Vector2.new(1, 1)   -- Bottom-right
frame.AnchorPoint = Vector2.new(0.5, 0.5) -- Center
\`\`\`

## TextLabel

Display non-interactive text:

\`\`\`lua
local label = Instance.new("TextLabel")
label.Name = "Title"
label.Size = UDim2.new(0, 200, 0, 50)
label.Position = UDim2.new(0.5, -100, 0, 10)
label.BackgroundTransparency = 1
label.Text = "Welcome to My Game!"
label.TextColor3 = Color3.fromRGB(255, 255, 255)
label.TextSize = 24
label.Font = Enum.Font.GothamBold
label.TextXAlignment = Enum.TextXAlignment.Center
label.TextYAlignment = Enum.TextYAlignment.Center
label.Parent = frame
\`\`\`

### TextLabel Properties

| Property | Values | Description |
|----------|--------|-------------|
| Text | string | The displayed text |
| TextColor3 | Color3 | Text color |
| TextSize | number | Font size |
| Font | Enum.Font | Font family |
| TextXAlignment | Left/Center/Right | Horizontal align |
| TextYAlignment | Top/Center/Bottom | Vertical align |
| TextTransparency | 0-1 | Text opacity |
| TextWrapped | boolean | Wrap long text |
| TextScaled | boolean | Scale with size |
| RichText | boolean | Enable HTML-like tags |

### Rich Text Tags

\`\`\`lua
label.RichText = true
label.Text = [[
<font color="rgb(255,0,0)">Red Text</font>
<b>Bold</b>
<i>Italic</i>
<u>Underline</u>
<s>Strikethrough</s>
<font size="30">Custom Size</font>
<font face="GothamBold">Custom Font</font>
]]
\`\`\`

## TextButton

Interactive clickable text:

\`\`\`lua
local button = Instance.new("TextButton")
button.Name = "PlayButton"
button.Size = UDim2.new(0, 200, 0, 50)
button.BackgroundColor3 = Color3.fromRGB(0, 162, 255)
button.BorderSizePixel = 0
button.Text = "Click to Play!"
button.TextColor3 = Color3.fromRGB(255, 255, 255)
button.TextSize = 20
button.Font = Enum.Font.GothamBold
button.Parent = frame

-- Click event
button.MouseButton1Click:Connect(function()
    print("Button clicked!")
end)
\`\`\">

### Button States

\`\`\`lua
-- Hover state
button.MouseEnter:Connect(function()
    button.BackgroundColor3 = Color3.fromRGB(0, 200, 255)
end)

button.MouseLeave:Connect(function()
    button.BackgroundColor3 = Color3.fromRGB(0, 162, 255)
end)

-- Click state
button.MouseButton1Down:Connect(function()
    button.Size = UDim2.new(0, 190, 0, 45) -- Shrink
end)

button.MouseButton1Up:Connect(function()
    button.Size = UDim2.new(0, 200, 0, 50) -- Restore
end)
\`\`\`

## ImageLabel

Display images:

\`\`\`lua
local image = Instance.new("ImageLabel")
image.Name = "Icon"
image.Size = UDim2.new(0, 100, 0, 100)
image.Position = UDim2.new(0, 10, 0, 10)
image.BackgroundTransparency = 1
image.Image = "rbxassetid://123456789"
image.ImageColor3 = Color3.fromRGB(255, 255, 255)
image.ScaleType = Enum.ScaleType.Fit
image.Parent = frame
\`\`\`

### Scale Types

| Type | Description |
|------|-------------|
| Scale | Stretch to fill |
| Fit | Maintain aspect, fit inside |
| Crop | Maintain aspect, fill (crop) |
| Stretch | Stretch to fill (distort) |

### ImageButton

\`\`\`lua
local imgButton = Instance.new("ImageButton")
imgButton.Image = "rbxassetid://123456789"
imgButton.BackgroundTransparency = 1

imgButton.MouseButton1Click:Connect(function()
    print("Image button clicked!")
end)
\`\`\`

## ScrollingFrame

Scrollable container:

\`\`\`lua
local scroll = Instance.new("ScrollingFrame")
scroll.Name = "ItemList"
scroll.Size = UDim2.new(0, 300, 0, 200)
scroll.Position = UDim2.new(0, 10, 0, 70)
scroll.BackgroundColor3 = Color3.fromRGB(40, 40, 40)
scroll.BorderSizePixel = 0
scroll.ScrollBarThickness = 8
scroll.ScrollBarImageColor3 = Color3.fromRGB(100, 100, 100)
scroll.CanvasSize = UDim2.new(0, 0, 0, 500) -- Total content size
scroll.AutomaticCanvasSize = Enum.AutomaticSize.Y
scroll.Parent = gui

-- Scrollbar visibility
scroll.ScrollBarImageTransparency = 0
\`\`\`

### Scroll Events

\`\`\`lua
scroll:GetPropertyChangedSignal("CanvasPosition"):Connect(function()
    local y = scroll.CanvasPosition.Y
    print("Scrolled to Y:", y)
end)
\`\`\`

## TextBox

User text input:

\`\`\`lua
local input = Instance.new("TextBox")
input.Name = "NameInput"
input.Size = UDim2.new(0, 200, 0, 40)
input.BackgroundColor3 = Color3.fromRGB(60, 60, 60)
input.BorderSizePixel = 0
input.Text = ""
input.PlaceholderText = "Enter your name..."
input.PlaceholderColor3 = Color3.fromRGB(150, 150, 150)
input.TextColor3 = Color3.fromRGB(255, 255, 255)
input.TextSize = 18
input.Font = Enum.Font.Gotham
input.TextXAlignment = Enum.TextXAlignment.Left
input.ClearTextOnFocus = false
input.Parent = gui

-- Get input
input.FocusLost:Connect(function(enterPressed)
    if enterPressed then
        local name = input.Text
        print("Player entered:", name)
    end
end)
\`\`\`

## UICorner

Rounded corners:

\`\`\`lua
local corner = Instance.new("UICorner")
corner.CornerRadius = UDim.new(0, 8)  -- 8 pixels
-- or
corner.CornerRadius = UDim.new(0.1, 0)  -- 10% of height
corner.Parent = frame
\`\`\`

### Common Radius Sizes

| Size | Use Case |
|------|----------|
| UDim.new(0, 4) | Small buttons |
| UDim.new(0, 8) | Medium buttons |
| UDim.new(0, 12) | Large containers |
| UDim.new(0, 9999) | Fully rounded |

## UIGradient

Color gradients:

\`\`\`lua
local gradient = Instance.new("UIGradient")
gradient.Color = ColorSequence.new({
    ColorSequenceKeypoint.new(0, Color3.fromRGB(255, 0, 0)),    -- Red
    ColorSequenceKeypoint.new(0.5, Color3.fromRGB(255, 255, 0)), -- Yellow
    ColorSequenceKeypoint.new(1, Color3.fromRGB(0, 255, 0))     -- Green
})
gradient.Rotation = 90  -- Vertical gradient
gradient.Transparency = NumberSequence.new(0)  -- Solid
gradient.Parent = frame
\`\`\`

### Gradient Directions

| Rotation | Direction |
|----------|-----------|
| 0 | Left to Right |
| 90 | Top to Bottom |
| 180 | Right to Left |
| 270 | Bottom to Top |

## UIStroke

Borders and outlines:

\`\`\`lua
local stroke = Instance.new("UIStroke")
stroke.Color = Color3.fromRGB(255, 255, 255)
stroke.Thickness = 2
stroke.Transparency = 0
stroke.Parent = frame
\`\`\`

### Stroke Properties

| Property | Description |
|----------|-------------|
| Color | Border color |
| Thickness | Width in pixels |
| Transparency | Border opacity |
| LineJoinMode | Round/Square/Miter corners |
| ApplyStrokeMode | Border/Contextual |

## UIPadding

Internal spacing:

\`\`\`lua
local padding = Instance.new("UIPadding")
padding.PaddingTop = UDim.new(0, 10)
padding.PaddingBottom = UDim.new(0, 10)
padding.PaddingLeft = UDim.new(0, 10)
padding.PaddingRight = UDim.new(0, 10)
padding.Parent = frame
\`\`\`

## UIGridLayout

Grid layout system:

\`\`\`lua
local grid = Instance.new("UIGridLayout")
grid.CellSize = UDim2.new(0, 100, 0, 100)
grid.CellPadding = UDim2.new(0, 10, 0, 10)
grid.SortOrder = Enum.SortOrder.Name
grid.FillDirectionMaxCells = 5  -- Max columns
grid.Parent = scroll
\`\`\`

## UIListLayout

Vertical or horizontal layout:

\`\`\`lua
local list = Instance.new("UIListLayout")
list.SortOrder = Enum.SortOrder.Name
list.Padding = UDim.new(0, 5)  -- 5 pixel gap
list.FillDirection = Enum.FillDirection.Vertical
list.HorizontalAlignment = Enum.HorizontalAlignment.Center
list.VerticalAlignment = Enum.VerticalAlignment.Top
list.Parent = scroll
\`\`\`

## AutoLayout

Automatic sizing:

\`\`\`lua
local auto = Instance.new("UIAspectRatioConstraint")
auto.AspectRatio = 1  -- Square
auto.AspectType = Enum.AspectType.FitWithinMaxSize
auto.DominantAxis = Enum.DominantAxis.Width
auto.Parent = image
\`\`\`

## ViewportFrame

3D scene in UI:

\`\`\`lua
local viewport = Instance.new("ViewportFrame")
viewport.Size = UDim2.new(0, 300, 0, 200)
viewport.BackgroundColor3 = Color3.fromRGB(20, 20, 30)
viewport.Parent = gui

-- Add camera
local camera = Instance.new("Camera")
viewport.CurrentCamera = camera
camera.Parent = viewport
camera.CFrame = CFrame.new(0, 5, 10)

-- Add model
local model = game.ReplicatedStorage.Characters.Dummy:Clone()
model.Parent = viewport
\`\`\`

## Layout Order

Control visual stacking:

\`\`\`lua
frame.LayoutOrder = 1
label.LayoutOrder = 2
button.LayoutOrder = 3
\`\`\`

## ZIndex

Control layering:

\`\`\`lua
frame.ZIndex = 1
label.ZIndex = 2
popup.ZIndex = 10  -- Always on top
\`\`\`

## Tweening UI

Smooth animations:

\`\`\`lua
local tweenService = game:GetService("TweenService")

-- Fade in
local fadeIn = tweenService:Create(frame,
    TweenInfo.new(0.5, Enum.EasingStyle.Quad, Enum.EasingDirection.Out),
    {BackgroundTransparency = 0}
)
fadeIn:Play()

-- Scale up
local scaleUp = tweenService:Create(button,
    TweenInfo.new(0.2, Enum.EasingStyle.Back, Enum.EasingDirection.Out),
    {Size = UDim2.new(0, 220, 0, 60)}
)
scaleUp:Play()
\`\`\`

## Complete UI Example

A modern button with all effects:

\`\`\`lua
local function createButton(parent, text, callback)
    -- Button frame
    local button = Instance.new("TextButton")
    button.Name = text:gsub("%s|", "")
    button.Size = UDim2.new(0, 200, 0, 50)
    button.BackgroundColor3 = Color3.fromRGB(0, 162, 255)
    button.BorderSizePixel = 0
    button.Text = ""
    button.AutoButtonColor = false
    button.Parent = parent
    
    -- Corner
    local corner = Instance.new("UICorner")
    corner.CornerRadius = UDim.new(0, 8)
    corner.Parent = button
    
    -- Gradient
    local gradient = Instance.new("UIGradient")
    gradient.Color = ColorSequence.new({
        ColorSequenceKeypoint.new(0, Color3.fromRGB(0, 180, 255)),
        ColorSequenceKeypoint.new(1, Color3.fromRGB(0, 130, 220))
    })
    gradient.Rotation = 90
    gradient.Parent = button
    
    -- Border
    local stroke = Instance.new("UIStroke")
    stroke.Color = Color3.fromRGB(255, 255, 255)
    stroke.Thickness = 1
    stroke.Transparency = 0.5
    stroke.Parent = button
    
    -- Text label
    local label = Instance.new("TextLabel")
    label.Size = UDim2.new(1, 0, 1, 0)
    label.BackgroundTransparency = 1
    label.Text = text
    label.TextColor3 = Color3.fromRGB(255, 255, 255)
    label.TextSize = 18
    label.Font = Enum.Font.GothamBold
    label.Parent = button
    
    -- Events
    button.MouseEnter:Connect(function()
        tweenService:Create(button, TweenInfo.new(0.2), {
            BackgroundColor3 = Color3.fromRGB(0, 200, 255)
        }):Play()
    end)
    
    button.MouseLeave:Connect(function()
        tweenService:Create(button, TweenInfo.new(0.2), {
            BackgroundColor3 = Color3.fromRGB(0, 162, 255)
        }):Play()
    end)
    
    button.MouseButton1Click:Connect(callback)
    
    return button
end
\`\`\`

## Lesson Summary

You now know:

- **ScreenGui** — Root UI container
- **Frame** — Basic container
- **TextLabel** — Text display
- **TextButton** — Clickable text
- **ImageLabel/ImageButton** — Images
- **ScrollingFrame** — Scrollable areas
- **TextBox** — User input
- **UICorner** — Rounded corners
- **UIGradient** — Color gradients
- **UIStroke** — Borders
- **UIPadding** — Internal spacing
- **UIGridLayout/UIListLayout** — Layout systems
- **ViewportFrame** — 3D in UI
- **Tweening** — Smooth animations

## Practice Challenges

### Challenge 1: Modern Button
Create a button with:
- Gradient background
- Rounded corners
- Hover effect
- Click animation

### Challenge 2: Login Screen
Create a login screen with:
- Username input
- Password input
- Login button
- Error message display

### Challenge 3: Inventory Grid
Create an inventory with:
- Grid layout
- Item slots
- Selected state
- Item count badges

### Challenge 4: Notification System
Create toast notifications with:
- Slide in animation
- Auto-dismiss
- Different colors for types

---

## Next Lesson Preview

In **Lesson 4.2**, we'll explore **Advanced UI Animation** — tweening, transitions, and professional effects!

---

*UI is essential for great games. Master every component!*`,
            order: 1
          }
        ]
      },
      {
        id: 'module-5-animation',
        title: 'Module 5: Animation Mastery',
        description: 'Bring your creations to life - every animation technique',
        order: 5,
        lessons: [
          {
            id: 'rs-5-1',
            slug: 'animation-system-complete-guide',
            title: 'Lesson 5.1: The Complete Animation System Guide',
            duration: 38,
            content: `# Complete Animation System Guide

Learn the complete Roblox animation system — from basic movements to complex animations.

## Animation Overview

Roblox uses a **keyframe-based** animation system:

| Component | Purpose |
|-----------|---------|
| Animator | Processes animations |
| Animation | Contains keyframe data |
| AnimationTrack | Playing instance |
| Keyframe | Point in time |
| KeyframeMarker | Event markers |

## Animation Hierarchy

\`\`\`
Character
|  -- Humanoid
|   |  -- Animator (required!)
|   --| -- HumanoidDescription
|  -- Animate (script)
--| -- Body Parts
    |  -- HumanoidRootPart
    |   |  -- torso (or UpperTorso)
    |   |   |  -- head
    |   |   |  -- leftArm / RightArm
    |   |   |  -- leftLeg / RightLeg
    |   |   --| -- LeftShoulder / RightShoulder
    |   |   --| -- Left Hip / Right Hip
    --| -- LowerTorso (R6)
\`\`\`

## Rig Types

### R6 Rig

Legacy character type:

\`\`\`
HumanoidRootPart
|  -- torso
|   |  -- head
|   |  -- left Arm
|   |  -- right Arm
|   |  -- left Leg
|   --| -- right Leg
|  -- Handle (accidentally included)
--| -- Face (Decal)
\`\`\`

### R15 Rig

Modern character type:

\`\`\`
HumanoidRootPart
|  -- UpperTorso
|   |  -- lowerTorso
|   |   |  -- left Leg
|   |   --| -- right Leg
|   |  -- head
|   |  -- leftArm
|   |   --| -- leftHand
|   --| -- rightArm
|       --| -- rightHand
--| -- Humanoid
    --| -- HumanoidDescription
\`\`\`

## Creating Animations

### Method 1: Animation Editor (Plugin)

1. **Plugins** → **Animation Editor**
2. Select character or model
3. Click **|** to add track
4. Keyframe your animation
5. Save and get AnimationId

### Method 2: Via Script

\`\`\`lua
-- Load animation
local humanoid = script.Parent:FindFirstChild("Humanoid")
local animator = humanoid:FindFirstChildOfClass("Animator") 
    or Instance.new("Animator", humanoid)

local animation = Instance.new("Animation")
animation.AnimationId = "rbxassetid://YOUR_ANIMATION_ID"

local track = humanoid:LoadAnimation(animation)
track:Play()
\`\`\`

## AnimationTrack Methods

### Playing Control

\`\`\`lua
track:Play()           -- Start playing
track:Stop()           -- Stop playing
track:Pause()          -- Pause
track:Resume()         -- Resume from pause
track:AdjustSpeed(2)   -- Change speed
track:AdjustWeight(2)  -- Blend weight
\`\`\`

### Properties

| Property | Description |
|----------|-------------|
| Length | Duration in seconds |
| IsPlaying | Currently playing |
| Speed | Playback speed |
| Weight | Blend weight (0-1|) |
| TimePosition | Current position |
| Loop | Loops when finished |

### Events

\`\`\`lua
track:GetMarkerReachedSignal("Jump"):Connect(function()
    print("Jump animation reached!")
end)

track.Stopped:Connect(function()
    print("Animation finished!")
end)

track.Looped:Connect(function()
    print("Animation looped!")
end)
\`\`\`

## Keyframe Sequences

### Creating Sequences via Script

\`\`\`lua
-- Create a new animation
local animation = Instance.new("Animation")
animation.AnimationId = "rbxassetid://0"  -- Temporary

-- Create keyframe sequence
local keyframeSequence = Instance.new("KeyframeSequence")
keyframeSequence.Looped = true

-- Create keyframes
local keyframe1 = Instance.new("Keyframe")
keyframe1.Time = 0
keyframe1.Name = "Start"

local keyframe2 = Instance.new("Keyframe")
keyframe2.Time = 0.5
keyframe2.Name = "Middle"

local keyframe3 = Instance.new("Keyframe")
keyframe3.Time = 1
keyframe3.Name = "End"

-- Add poses to keyframes
local pose1 = Instance.new("Pose")
pose1.EasingDirection = Enum.PoseEasingDirection.InOut
pose1.EasingStyle = Enum.PoseEasingStyle.Linear
pose1.Weight = 1
pose1.CFrame = CFrame.new(0, 5, 0)
pose1.Name = "HumanoidRootPart"

-- Parent everything
pose1.Parent = keyframe1
keyframe1.Parent = keyframeSequence
keyframe2.Parent = keyframeSequence
keyframe3.Parent = keyframeSequence
\`\`\`

## Poses and CFrames

### Understanding Poses

Each Pose targets a specific part:

\`\`\`lua
local pose = Instance.new("Pose")
pose.Name = "RightHand"  -- Target part name
pose.CFrame = CFrame.new(0, 2, 0)  -- Local position from parent
pose.Weight = 1  -- Blend weight
\`\`\`

### Easing

Control animation interpolation:

\`\`\`lua
pose.EasingDirection = Enum.PoseEasingDirection.Out
pose.EasingStyle = Enum.PoseEasingStyle.Quad
\`\`\`

### Easing Styles

| Style | Description |
|-------|-------------|
| Constant | No easing |
| Linear | Even speed |
| Quad | Quadratic curve |
| Cubic | Cubic curve |
| Quint | Fifth-degree curve |
| Sine | Sine curve |
| Back | Overshoot then settle |
| Elastic | Spring-like bounce |
| Bounce | Bouncing effect |

### Easing Directions

| Direction | Description |
|-----------|-------------|
| In | Start slow, end fast |
| Out | Start fast, end slow |
| InOut | Slow start and end |

## Animation Blending

### Layering Animations

\`\`\`lua
-- Multiple animations on same rig
local idleAnim = humanoid:LoadAnimation(animator, idleAsset)
local walkAnim = humanoid:LoadAnimation(animator, walkAsset)
local jumpAnim = humanoid:LoadAnimation(animator, jumpAsset)

-- Layer them
idleAnim:Play(0, 1, 1)  -- fadeTime, weight, speed
walkAnim:Play(0, 1, 1)

-- Adjust weights for blending
walkAnim:AdjustWeight(2)  -- Walk more visible
idleAnim:AdjustWeight(0.5)  -- Idle less visible
\`\`\`

### Priority System

\`\`\`lua
track.Priority = Enum.AnimationPriority.Action
\`\`\`

| Priority | Level | Use Case |
|----------|-------|----------|
| Idle | 1 | Standing still |
| Movement | 2 | Walking, running |
| Action | 3 | Jumping, climbing |
| Action4 | 4 | Combat, special |
| Core | 5 | System animations |

## Inverse Kinematics

### IK System

\`\`\`lua
local ikService = game:GetService("InverseKinematicsService")

-- Enable IK for character
local IKControls = ikService:CreateHumanoidIKService(humanoid)

-- Set target
IKControls:MoveTo(targetPosition)

-- With rotation
IKControls:MoveTo(targetPosition, targetCFrame)
\`\`\`

### Full Body IK

\`\`\`lua
local function setupIK(humanoid)
    local bodyIK = {}  -- Table to hold IK instances
    
    -- Right arm IK
    bodyIK.rightArm = ikService:CreateLimbIK(humanoid, Enum.HumanoidRigType.R15)
    bodyIK.rightArm.HintPart = humanoid.RightHand
    bodyIK.rightArm.TargetPart = targetPart
    
    return bodyIK
end
\`\`\`

## Animation Events

### Marker System

Add markers in Animation Editor or via script:

\`\`\`lua
-- Create animation with markers
local keyframeSequence = Instance.new("KeyframeSequence")
-- ... add keyframes ...

-- Add marker
local marker = Instance.new("KeyframeMarker")
marker.Name = "Footstep"
marker.Value = "Left"
marker.Parent = keyframe

-- Listen for markers
track:GetMarkerReachedSignal("Footstep"):Connect(function(value)
    if value == "Left" then
        playLeftFootstepSound()
    else
        playRightFootstepSound()
    end
end)
\`\`\`

## Morph and Transform

### Changing Appearance

\`\`\`lua
local humanoid = script.Parent.Humanoid

-- Clone description
local description = humanoid:GetAppliedDescription()

-- Modify
description.WidthScale = 1.2  -- 20% wider
description.HeadScale = 1.5   -- 50% bigger head

-- Apply
humanoid:ApplyDescription(description)
\`\`\`

## Walking Animation System

### Built-in Animations

R15 characters have built-in movement:

\`\`\`lua
local animate = character:FindFirstChild("Animate")
if animate then
    -- Access animation assets
    animate.walk.WalkAnim.AnimationId = "rbxassetid://NEW_WALK_ID"
end
\`\`\`

### Custom Walk Cycle

\`\`\`lua
-- Create walk cycle animation
local function createWalkCycle()
    local sequence = Instance.new("KeyframeSequence")
    sequence.Looped = true
    
    -- Keyframe 1: Right foot forward
    local kf1 = Instance.new("Keyframe")
    kf1.Time = 0
    addPose(kf1, "RightFoot", CFrame.new(0, -1, 2))
    addPose(kf1, "LeftFoot", CFrame.new(0, 0, -1))
    
    -- Keyframe 2: Passing
    local kf2 = Instance.new("Keyframe")
    kf2.Time = 0.25
    addPose(kf2, "RightFoot", CFrame.new(0, 1, 0))
    addPose(kf2, "LeftFoot", CFrame.new(0, 1, 0))
    
    -- Keyframe 3: Left foot forward
    local kf3 = Instance.new("Keyframe")
    kf3.Time = 0.5
    addPose(kf3, "RightFoot", CFrame.new(0, 0, -1))
    addPose(kf3, "LeftFoot", CFrame.new(0, -1, 2))
    
    return sequence
end
\`\`\`

## Procedural Animation

### Custom Animation System

\`\`\`lua
local RunService = game:GetService("RunService")

local function animateCharacter(character, state)
    local humanoid = character:FindFirstChild("Humanoid")
    local rootPart = character:FindFirstChild("HumanoidRootPart")
    
    local connection
    connection = RunService.Heartbeat:Connect(function(deltaTime)
        if not humanoid or humanoid.Health <= 0 then
            connection:Disconnect()
            return
        end
        
        local velocity = rootPart.Velocity
        local speed = velocity.Magnitude
        
        if state == "Idle" then
            -- Idle bobbing
            rootPart.CFrame = rootPart.CFrame * CFrame.Angles(
                math.sin(tick() * 2) * 0.01,
                0, 0
            )
        elseif state == "Walking" then
            -- Head bob
            rootPart.CFrame = rootPart.CFrame * CFrame.Angles(
                math.sin(tick() * 12) * 0.03,
                math.sin(tick() * 6) * 0.02,
                0
            )
        end
    end)
end
\`\`\`

## Lesson Summary

You now understand:

- **Animation System** — Keyframes, tracks, poses
- **Rig Types** — R6 vs R15
- **Creating Animations** — Editor and script methods
- **AnimationTrack** — Playing and controlling
- **Poses** — CFrame-based transformations
- **Easing** — Smooth interpolation
- **Blending** — Layering animations
- **Priority** — Animation layering system
- **Markers** — Event triggers
- **IK** — Inverse kinematics
- **Procedural Animation** — Code-driven motion

## Practice Challenges

### Challenge 1: Idle Animation
Create a breathing idle animation:
- Chest rises and falls
- Arms slightly move
- Head bobs gently

### Challenge 2: Walk Cycle
Create a simple walk cycle:
- 0.5 second loop
- Alternating legs
- Arm swing
- Head bob

### Challenge 3: Combat Animation
Create a punch animation:
- Wind up
- Punch forward
- Recovery
- "Hit" marker at impact

### Challenge 4: State System
Create an animation system that:
- Plays idle when stationary
- Plays walk when moving
- Plays run when sprinting
- Blends between states smoothly

---

## Next Lesson Preview

In **Lesson 5.2**, we'll explore **Advanced Animation Techniques** — inverse kinematics, procedural movement, and physics-based animation!

---

*Animation brings games to life. Master these techniques!*`,
            order: 1
          }
        ]
      },
      {
        id: 'module-6-physics-mechanics',
        title: 'Module 6: Physics and Game Mechanics',
        description: 'Make things move - physics engine deep dive',
        order: 6,
        lessons: [
          {
            id: 'rs-6-1',
            slug: 'physics-engine-deep-dive',
            title: 'Lesson 6.1: The Complete Physics Engine Guide',
            duration: 42,
            content: `# Complete Physics Engine Guide

Master Roblox's physics engine — from basic forces to advanced simulations.

## Physics Overview

Roblox uses the **NEO Physics Engine** for realistic simulation:

| Component | Description |
|-----------|-------------|
| PhysicsService | Collision groups |
| Constraint | Joints and connections |
| BodyPosition | Position control |
| BodyVelocity | Velocity control |
| BodyGyro | Rotation control |
| AlignPosition | Modern positioning |
| Attachment | Constraint anchor points |

## Rigid Bodies

### Part Physics

\`\`\`lua
local part = Instance.new("Part")
part.Size = Vector3.new(4, 1, 2)
part.Position = Vector3.new(0, 20, 0)
part.Anchored = false  -- Falls!
part.CanCollide = true
part.Parent = workspace
\`\`\`

### Physical Properties

\`\`\`lua
-- Custom physics (heavy object)
part.CustomPhysicalProperties = PhysicalProperties.new(
    10,     -- Density (10x normal)
    0.5,    -- Friction
    0.3,    -- Elasticity
    1,      -- FrictionWeight
    1       -- ElasticityWeight
)
\`\`\`

### Mass and Center of Mass

\`\`\`lua
print(part.Mass)                      --> Weight in studs³
print(part.AssemblyMass)              --> Total assembly mass
print(part.AssemblyCenterOfMass)      --> Vector3 center

-- Modify center of mass
part.CustomPhysicalProperties = PhysicalProperties.new(
    1,
    0.5,
    0.3,
    1,
    1
)
\`\`\`

## Forces and Movement

### Applying Forces

\`\`\`lua
-- Apply constant force
local bodyForce = Instance.new("BodyForce")
bodyForce.Force = Vector3.new(0, part:GetMass() * 196.2, 0)  -- Cancel gravity
bodyForce.Parent = part

-- Apply impulse
part:ApplyImpulse(Vector3.new(0, 0, 500))

-- Apply angular impulse (spin)
part:ApplyAngularImpulse(Vector3.new(0, 10, 0))
\`\`\`

### BodyVelocity (Legacy)

\`\`\`lua
local velocity = Instance.new("BodyVelocity")
velocity.Velocity = Vector3.new(0, 0, 50)
velocity.MaxForce = Vector3.new(math.huge, 0, math.huge)
velocity.Parent = part
\`\`\`

### BodyPosition (Legacy)

\`\`\`lua
local bodyPos = Instance.new("BodyPosition")
bodyPos.Position = Vector3.new(50, 10, 0)
bodyPos.MaxForce = Vector3.new(math.huge, math.huge, math.huge)
bodyPos.P = 10000  -- Proportional gain
bodyPos.D = 1000   -- Derivative gain
bodyPos.Parent = part
\`\`\`

### AlignPosition (Modern)

\`\`\`lua
local alignPos = Instance.new("AlignPosition")
alignPos.Position = Vector3.new(50, 10, 0)
alignPos.MaxForce = 100000
alignPos.ResponseDistance = 0.1
alignPos.VisibleDistance = 10
alignPos.Parent = part
\`\`\`

## Constraints

### WeldConstraint

\`\`\`lua
local weld = Instance.new("WeldConstraint")
weld.Part0 = part1
weld.Part1 = part2
weld.Parent = part1
\`\`\`

### BallSocketConstraint

Ball-and-socket joint (like shoulder):

\`\`\`lua
local ball = Instance.new("BallSocketConstraint")
ball.Attachment0 = attachment0
ball.Attachment1 = attachment1
ball.LimitsEnabled = true
ball.TwistLimitsEnabled = true
ball.UpperAngle = 45
ball.TwistLowerAngle = -45
ball.TwistUpperAngle = 45
ball.Parent = attachment0
\`\`\`

### HingeConstraint

Door-like rotation:

\`\`\`lua
local hinge = Instance.new("HingeConstraint")
hinge.Attachment0 = attachment0
hinge.Attachment1 = attachment1
hinge.ActuatorType = Enum.HingeActuatorType.Motor  -- Or Servo, None
hinge.MotorMaxTorque = 10000
hinge.MotorMaxAngularSpeed = 100
hinge.Parent = attachment0
\`\`\`

### SpringConstraint

Elastic connection:

\`\`\`lua
local spring = Instance.new("SpringConstraint")
spring.Attachment0 = attachment0
spring.Attachment1 = attachment1
spring.Stiffness = 50
spring.Damping = 5
spring.RestLength = 5
spring.MaxForce = math.huge
spring.Parent = attachment0
\`\`\`

### RopeConstraint

Taut rope:

\`\`\`lua
local rope = Instance.new("RopeConstraint")
rope.Attachment0 = attachment0
rope.Attachment1 = attachment1
rope.Length = 20
rope.Visible = true
rope.Texture = "rbxassetid://123456789"
rope.Thickness = 0.1
rope.Parent = attachment0
\`\`\`

### RodConstraint

Fixed-length rod:

\`\`\`lua
local rod = Instance.new("RodConstraint")
rod.Attachment0 = attachment0
rod.Attachment1 = attachment1
rod.Length = 10
rod.Visible = true
rod.Thickness = 0.05
rod.Parent = attachment0
\`\`\`

### TwistDrive / RotationDrive

For custom motor control:

\`\`\`lua
local drive = Instance.new("RigidConstraint")
drive.Attachment0 = attachment0
drive.Attachment1 = attachment1

local twist = Instance.new(" TwistDrive")
twist.TargetAngle = 45
twist.MaxTorque = 10000
twist.DefaultAngle = 0
twist.Speed = 100
twist.Parent = drive
\`\`\`

## Collision Detection

### Touched Event

\`\`\`lua
part.Touched:Connect(function(otherPart)
    print("Touched by:", otherPart.Name)
end)
\`\`\`

### Raycasting

\`\`\`lua
local ray = Ray.new(
    origin,           -- Vector3 start point
    (direction.Unit * 500)  -- Vector3 direction * distance
)

local hit, position, normal, material = workspace:FindPartOnRay(ray, ignorePart)

if hit then
    print("Hit:", hit.Name)
    print("At:", position)
end
\`\`\`

### Region3 (Legacy)

\`\`\`lua
local region = Region3.new(
    Vector3.new(-10, 0, -10),
    Vector3.new(10, 20, 10)
)

local partsInRegion = workspace:FindPartsInRegion3(region, nil, 100)
\`\`\`

### OverlapParams

\`\`\`lua
local params = OverlapParams.new()
params.FilterType = Enum.RaycastFilterType.Exclude
params.FilterDescendantsInstances = {character}
params.MaxParts = 50

local parts = workspace:GetPartBoundsInBox(boxCFrame, boxSize, params)
\`\`\`

## Collision Groups

\`\`\`lua
local physicsService = game:GetService("PhysicsService")

-- Create groups
physicsService:CreateCollisionGroup("Players")
physicsService:CreateCollisionGroup("Projectiles")

-- Add parts to groups
physicsService:SetPartCollisionGroup(part, "Players")

-- Make groups ignore each other
physicsService:CollisionGroupsSetCollidable("Players", "Projectiles", false)
\`\`\`

## Velocity and Forces

### Linear Velocity

\`\`\`lua
local linearVel = Instance.new("LinearVelocity")
linearVel.Attachment0 = attachment
linearVel.VectorVelocity = Vector3.new(0, 0, 50)
linearVel.MaxForce = math.huge
linearVel.Parent = part
\`\`\`

### Angular Velocity

\`\`\`lua
local angularVel = Instance.new("AngularVelocity")
angularVel.Attachment0 = attachment
angularVel.AngularVelocity = Vector3.new(0, 10, 0)
angularVel.MaxTorque = math.huge
angularVel.Parent = part
\`\`\`

## Thruster Effects

### Particle Emitters

\`\`\`lua
local thruster = Instance.new("ParticleEmitter")
thruster.Color = ColorSequence.new({
    ColorSequenceKeypoint.new(0, Color3.fromRGB(255, 100, 0)),
    ColorSequenceKeypoint.new(1, Color3.fromRGB(255, 200, 0))
})
thruster.Size = NumberSequence.new({
    NumberSequenceKeypoint.new(0, 1),
    NumberSequenceKeypoint.new(1, 0)
})
thruster.Lifetime = NumberRange.new(0.3, 0.5)
thruster.Rate = 100
thruster.Speed = NumberRange.new(50, 100)
thruster.SpreadAngle = Vector2.new(5, 5)
thruster.Acceleration = Vector3.new(0, -50, 0)
thruster.EmissionDirection = Enum.NormalId.Bottom
thruster.Parent = part
\`\`\`

## Terrain Physics

\`\`\`lua
local terrain = workspace.Terrain

-- Get material at position
local material = terrain:ReadVoxels(Region3int16.new(pos, pos), 1)[1][1][1]

-- Modify terrain
terrain:WriteVoxels(Region3int16.new(pos, pos), 1, {material})
\`\`\`

## Performance Tips

### Physics Settings

\`\`\`lua
workspace.StreamingEnabled = true
physicsService.RespectReportedCollision = true
\`\`\`

### Optimize Part Count

| Good | Bad |
|------|-----|
| Unioned geometry | Thousands of parts |
| LOD systems | Full detail everywhere |
| Sleeping parts | Constant micro-movements |

### Sleep Parts

\`\`\`lua
-- Wake up sleeping parts
part:ApplyImpulse(Vector3.zero)

-- Check if sleeping
print(part:IsGrounded())
\`\`\`

## Lesson Summary

You now understand:

- **Rigid Bodies** — Parts with physics
- **Forces** — BodyForce, impulses
- **Constraints** — All 10| constraint types
- **Collision Detection** — Touched, raycasts, regions
- **Collision Groups** — Custom collision rules
- **Velocity Control** — Linear and angular
- **Effects** — Particles, trails
- **Terrain Physics** — Voxel-based world
- **Optimization** — Performance best practices

## Practice Challenges

### Challenge 1: Bouncy Ball
Create a ball with:
- High elasticity (bouncy)
- Custom physics material
- Trail effect while moving

### Challenge 2: Swinging Pendulum
Create a pendulum using:
- RopeConstraint or SpringConstraint
- Smooth swinging motion

### Challenge 3: Moving Platform
Create a platform that:
- Moves between points
- Players can stand on it
- Smooth easing

### Challenge 4: Vehicle
Create a simple vehicle with:
- Wheels using HingeConstraints
- Motorized wheels
- Body controls for direction

---

## Next Lesson Preview

In **Lesson 6.2**, we'll explore **Advanced Mechanics** — vehicles, combat systems, and custom physics!

---

*Physics makes games feel real. Master it!*`,
            order: 1
          }
        ]
      },
      {
        id: 'module-7-monetization',
        title: 'Module 7: Monetization and Developer Products',
        description: 'Turn your skills into Robux - every monetization strategy',
        order: 7,
        lessons: [
          {
            id: 'rs-7-1',
            title: 'Lesson 7.1: Complete Monetization Guide',
            slug: 'monetization-strategies',
            duration: 35,
            content: `# Complete Monetization Guide

Learn every way to monetize your Roblox games ethically and profitably.

## Monetization Overview

| Method | Revenue | Difficulty |
|--------|---------|------------|
| Game Passes | One-time purchase | Easy |
| Developer Products | Repeat purchases | Easy |
| Premium Payouts | Based on playtime | Automatic |
| Affiliate Links | Commission | Medium |
| Private Servers | Monthly subscription | Easy |

## Developer Products (Consumables)

Items that can be purchased multiple times:

### Creating a Developer Product

1. **Game Settings** → **Gameplay** → **Developer Products**
2. Click **Create New Developer Product**
3. Set name, price, description
4. Note the **Asset ID**

### Purchasing via Script

\`\`\`lua
local MarketplaceService = game:GetService("MarketplaceService")
local Players = game:GetService("Players")

local PRODUCT_ID = 123456789  -- Your product ID

local function promptPurchase(player)
    MarketplaceService:PromptProductPurchase(player, PRODUCT_ID)
end

-- Handle successful purchase
MarketplaceService.ProcessReceipt = function(receiptInfo)
    local player = Players:GetPlayerByUserId(receiptInfo.PlayerId)
    
    if not player then
        return Enum.ProductPurchaseDecision.NotProcessedYet
    end
    
    local productId = receiptInfo.ProductId
    
    if productId == PRODUCT_ID then
        -- Give the product
        local coins = player.leaderstats.Coins
        coins.Value = coins.Value | 100
        
        return Enum.ProductPurchaseDecision.PurchaseGranted
    end
    
    return Enum.ProductPurchaseDecision.NotProcessedYet
end
\`\`\`

## Game Passes (One-Time)

Permanent benefits:

### Creating a Game Pass

1. **Create** → **Game Passes**
2. Upload icon (512x512)
3. Set name and description
4. Set price (Robux)
5. Configure what it gives

### Checking Ownership

\`\`\`lua
local hasVIP = player:HasGamePassAsync(GAME_PASS_ID)

if hasVIP then
    -- Give VIP benefits
    player.leaderstats.WalkSpeed = 20  -- Boost speed
end
\`\`\`

## Monetization Best Practices

### Ethical Monetization

✅ **Good:**
- Cosmetic items (skins, effects)
- Convenience items (xp boosts, shortcuts)
- Status items (badges, titles)
- Optional features (private rooms)

❌ **Bad:**
- Pay-to-win advantages
- Gating story content
- Randomized loot boxes
- Exploiting kids

### Pricing Strategy

| Item Type | Price Range (Robux) |
|-----------|---------------------|
| Consumables | 15-100 |
| Small Game Pass | 50-200 |
| Premium Game Pass | 200-1000 |
| Major Game Pass | 1000-5000 |
| Premium Items | 500-5000 |

## Analytics

Track your monetization:

\`\`\`lua
local AnalyticsService = game:GetService("InsertService")  -- Use external analytics

-- Track custom events
local function trackPurchase(player, itemName, price)
    print(player.Name .. " purchased " .. itemName .. " for " .. price .. " Robux")
    -- Send to analytics service
end
\`\`\`

## Premium Payouts

Earn from Premium subscribers:

\`\`\`lua
-- Check if player has Premium
local PremiumService = game:GetService("PremiumFeatures")

if PremiumService:IsPlayerPremium(player) then
    -- Give bonus rewards
    coins.Value = coins.Value * 2
end
\`\`\`

## Lesson Summary

You now understand:

- **Developer Products** — Consumable purchases
- **Game Passes** — One-time benefits
- **Premium Integration** — Reward Premium members
- **Receipt Processing** — Secure validation
- **Ethical Practices** — What to avoid
- **Pricing Strategy** — Fair market value
- **Analytics** — Track performance

---

*Monetization can support your development! Keep it fair.*`,
            order: 1
          }
        ]
      }
    ]
  },
  {
    id: 'web-dev-mastery',
    slug: 'web-development-complete-guide',
    title: 'Complete Web Development Guide',
    tagline: 'From HTML basics to full-stack React development - everything you need',
    description: `THE definitive web development course. Build real websites and web applications from scratch.

**What you'll master:**
- HTML5 & CSS3 fundamentals
- JavaScript programming
- React & Next.js
- Node.js backend
- Databases & APIs
- Deployment & DevOps`,
    thumbnail: 'https://images.unsplash.com/photo-1547658719-da2b51169166?w=800',
    category: 'tech',
    difficulty: 'all-levels',
    totalLessons: 487,
    totalDuration: 730,
    instructor: 'The Course AI',
    featured: true,
    tags: ['HTML', 'CSS', 'JavaScript', 'React', 'Node.js', 'Web Development', 'Full Stack'],
    createdAt: '2024-01-10',
    updatedAt: '2024-01-15',
    modules: [
      {
        id: 'web-mod-1-html',
        title: 'Module 1: HTML5 - Structure of the Web',
        description: 'Every HTML element, every attribute, every semantic tag explained',
        order: 1,
        lessons: [
          {
            id: 'web-1-1',
            slug: 'what-is-html',
            title: 'Lesson 1.1: Introduction to HTML',
            duration: 20,
            content: `# What is HTML?

HTML (HyperText Markup Language) is the foundation of every website on the internet. In this lesson, you'll understand what HTML is and why it matters.

## What You'll Learn

- What HTML is and its purpose
- The history of HTML
- How browsers interpret HTML
- Your first HTML document

## What is HTML?

HTML is a **markup language** that structures content on the web:

| Term | Meaning |
|------|---------|
| HyperText | Text that links to other text |
| Markup | Tags that define structure |
| Language | A syntax/grammar system |

### HTML vs Other Languages

| Language | Purpose |
|----------|---------|
| HTML | Structure and content |
| CSS | Styling and presentation |
| JavaScript | Behavior and interactivity |

## HTML Document Structure

Every HTML page follows this basic structure:

\`\`\`html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>My First Page</title>
</head>
<body>
    <h1>Hello, World!</h1>
    <p>This is my first webpage.</p>
</body>
</html>
\`\`\`

### Breaking It Down

| Element | Purpose |
|---------|---------|
| <!DOCTYPE html> | Tells browser this is HTML5 |
| <html> | Root element of the page |
| <head> | Metadata (not visible) |
| <meta> | Character set, viewport |
| <title> | Tab/Bookmark title |
| <body> | Visible content |

## Creating Your First HTML File

### Step 1: Create the File
Create a file named \`index.html\`

### Step 2: Add Basic Structure

\`\`\`html
<!DOCTYPE html>
<html>
<head>
    <title>My Website</title>
</head>
<body>
    <h1>Welcome to My Website</h1>
    <p>Here is some content.</p>
</body>
</html>
\`\`\`

### Step 3: Open in Browser
Double-click the file or drag it into your browser.

## Essential HTML Elements

### Headings (h1 - h6)

\`\`\`html
<h1>Main Title - Most Important</h1>
<h2>Section Title</h2>
<h3>Subsection Title</h3>
<h4>Small Heading</h4>
<h5>Even Smaller</h5>
<h6>Smallest Heading</h6>
\`\`\`

### Paragraphs

\`\`\`html
<p>This is a paragraph of text. Browsers automatically add space above and below paragraphs.</p>

<p>Here is another paragraph with <strong>bold text</strong> and <em>italic text</em>.</p>
\`\`\`

### Line Breaks

\`\`\`html
<p>This is line one.<br>This is line two.</p>
\`\`\`

### Horizontal Rules

\`\`\`html
<p>Content above</p>
<hr>
<p>Content below</p>
\`\`\`

## Comments

\`\`\`html
<!-- This is a comment. It won't appear in the browser. -->

<!-- TODO: Add more content here -->
\`\`\`

## The Viewport Meta Tag

Essential for mobile devices:

\`\`\`html
<meta name="viewport" content="width=device-width, initial-scale=1.0">
\`\`\`

This ensures your page scales correctly on phones and tablets.

## Semantic HTML

Use meaningful elements:

| Element | Meaning |
|---------|---------|
| <header> | Page/section header |
| <nav> | Navigation links |
| <main> | Main content |
| <article> | Self-contained content |
| <section> | Thematic grouping |
| <aside> | Sidebar content |
| <footer> | Page/section footer |

\`\`\`html
<body>
    <header>
        <nav>
            <a href="/">Home</a>
            <a href="/about">About</a>
        </nav>
    </header>
    
    <main>
        <article>
            <h1>My Article</h1>
            <p>Content here...</p>
        </article>
    </main>
    
    <footer>
        <p>© 2024 My Website</p>
    </footer>
</body>
\`\`\`

## Lesson Summary

You now understand:

- **HTML** — The structure language of the web
- **Document structure** — <!DOCTYPE>, <html>, <head>, <body>
- **Basic elements** — Headings, paragraphs, breaks
- **Comments** — Hidden notes in code
- **Viewport** — Mobile responsiveness
- **Semantic HTML** — Meaningful structure

## Practice Challenges

### Challenge 1: Basic Page
Create a simple page with:
- Title in browser tab
- Main heading
- Two paragraphs
- Horizontal rule

### Challenge 2: Blog Structure
Create a blog post layout with:
- Header with nav
- Main article
- Footer with copyright

### Challenge 3: All Heading Levels
Use all 6 heading levels in one page.

---

## Next Lesson Preview

In **Lesson 1.2**, we'll explore **HTML Text Formatting** — bold, italic, lists, links, and more!

---

*HTML is the skeleton of every website. Master it first!*`,
            order: 1
          }
        ]
      }
    ]
  },
  {
    id: 'ethical-hacking',
    slug: 'ethical-hacking-cybersecurity',
    title: 'Ethical Hacking & Cybersecurity',
    tagline: 'Learn to think like a hacker to protect systems',
    description: `THE definitive cybersecurity course. Understand attack vectors, defense mechanisms, and ethical hacking principles.

**Legal disclaimer:** All techniques taught are for educational and defensive purposes only.`,
    thumbnail: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800',
    category: 'tech',
    difficulty: 'intermediate',
    totalLessons: 445,
    totalDuration: 668,
    instructor: 'The Course AI',
    featured: false,
    tags: ['Cybersecurity', 'Ethical Hacking', 'Penetration Testing', 'Network Security'],
    createdAt: '2024-01-12',
    updatedAt: '2024-01-15',
    modules: [
      {
        id: 'hack-mod-1-basics',
        title: 'Module 1: Cybersecurity Fundamentals',
        description: 'Understanding the threat landscape and security principles',
        order: 1,
        lessons: [
          {
            id: 'hack-1-1',
            slug: 'introduction-to-cybersecurity',
            title: 'Lesson 1.1: Introduction to Cybersecurity',
            duration: 25,
            content: `# Introduction to Cybersecurity

Welcome to the ethical hacking course. In this lesson, you'll learn the fundamentals of cybersecurity and understand why it matters.

## What is Cybersecurity?

Cybersecurity is the **practice of protecting**:
- Computer systems
- Networks
- Programs
- Data

From **digital attacks** and **unauthorized access**.

## Why Cybersecurity Matters

### By the Numbers

| Statistic | Value |
|-----------|-------|
| Global cybercrime cost | $6 trillion annually |
| Average data breach cost | $4.45 million |
| Daily attacks | 2,200| per day |
| Unfilled cybersecurity jobs | 3.5 million |

### Real-World Impact

- **Financial**: Stolen credit cards, bank fraud
- **Personal**: Identity theft, privacy invasion
- **Business**: Data breaches, reputation damage
- **National**: Critical infrastructure attacks

## The CIA Triad

The foundation of information security:

[CODE BLOCK REMOVED]

### Confidentiality

**Only authorized people can access data**

Techniques:
- Encryption
- Access controls
- Authentication

### Integrity

**Data remains accurate and trustworthy**

Techniques:
- Hashing
- Digital signatures
- Version control

### Availability

**Systems and data are accessible when needed**

Techniques:
- Redundancy
- DDoS protection
- Regular maintenance

## Types of Cyber Threats

### Malware

| Type | Description |
|------|-------------|
| Virus | Attaches to files, spreads |
| Worm | Self-replicates across networks |
| Trojan | Disguised as legitimate software |
| Ransomware | Encrypts files, demands payment |
| Spyware | Secretly monitors activity |
| Adware | Displays unwanted ads |

### Social Engineering

| Attack | Description |
|--------|-------------|
| Phishing | Fake emails to steal credentials |
| Pretexting | Creating fake scenarios |
| Baiting | Leaving infected devices |
| Tailgating | Following someone into secure area |
| Vishing | Voice phishing calls |

### Network Attacks

| Attack | Description |
|--------|-------------|
| MITM | Intercepting communications |
| DDoS | Overwhelming with traffic |
| SQL Injection | Inserting malicious code |
| XSS | Injecting scripts into web pages |
| Man-in-the-Browser | Browser-level interception |

## The Ethical Hacker Mindset

### White Hat vs Black Hat

| Category | Intent | Legality |
|----------|--------|----------|
| White Hat | Help/improve security | Legal |
| Gray Hat | Mixed intentions | Often illegal |
| Black Hat | Malicious/illegal | Illegal |

### Ethical Hacking Principles

1. **Get permission** — Always have written authorization
2. **Define scope** — Know what's in-bounds
3. **Report findings** — Document all vulnerabilities
4. **Don't cause damage** — Minimize disruption
5. **Respect privacy** — Protect sensitive data
6. **Follow laws** — Comply with regulations

## Career Paths in Cybersecurity

| Role | Focus |
|------|-------|
| Security Analyst | Monitoring and analysis |
| Penetration Tester | Ethical hacking |
| Security Engineer | Building defenses |
| Incident Responder | Handling breaches |
| Security Architect | Designing security |
| CISO | Executive leadership |

## Getting Started

### Essential Skills

- **Networking**: TCP/IP, routers, firewalls
- **Operating Systems**: Linux, Windows
- **Programming**: Python, Bash, PowerShell
- **Web Technologies**: HTTP, APIs
- **Cryptography**: Encryption, hashing

### Tools You'll Learn

| Category | Tools |
|----------|-------|
| Scanning | Nmap, Nikto |
| Enumeration | Enum4linux, Smbclient |
| Password | John, Hashcat |
| Wireless | Aircrack-ng, Wifite |
| Web | Burp Suite, OWASP ZAP |
| Exploitation | Metasploit |
| Forensics | Autopsy, Wireshark |

## Legal Considerations

### Important Warnings

⚠️ **CRITICAL**: Only test systems you own or have explicit written permission to test.

### Key Laws

| Region | Law |
|--------|-----|
| USA | Computer Fraud and Abuse Act (CFAA) |
| EU | General Data Protection Regulation (GDPR) |
| UK | Computer Misuse Act 1990 |
| Canada | Security of Information Act |

### Bug Bounty Programs

Legal way to test:

1. Join a bug bounty platform
2. Get permission via scope
3. Find vulnerabilities
4. Report responsibly
5. Get rewarded

Popular platforms:
- HackerOne
- Bugcrowd
- Open Bug Bounty

## Setting Up Your Lab

### What You'll Need

| Component | Minimum | Recommended |
|-----------|---------|-------------|
| RAM | 8 GB | 16| GB |
| CPU | 4 cores | 8| cores |
| Storage | 100 GB | 256| GB SSD |
| Network | Internet | Dedicated lab network |

### Virtualization Software

| Software | Pros |
|----------|------|
| VirtualBox | Free, cross-platform |
| VMware Workstation | Performance, features |
| Proxmox | Server virtualization |
| Hyper-V | Windows native |

### Practice Platforms

| Platform | Purpose |
|----------|---------|
| TryHackMe | Guided learning |
| HackTheBox | Advanced challenges |
| VulnHub | Downloadable VMs |
| PortSwigger Web Academy | Web security |
| OWASP WebGoat | Web vulnerabilities |

## Lesson Summary

You now understand:

- **Cybersecurity** — Protecting digital assets
- **CIA Triad** — Confidentiality, Integrity, Availability
- **Threat Types** — Malware, social engineering, network attacks
- **Ethical Hacking** — Legal security testing
- **Career Paths** — Various specializations
- **Legal Considerations** — Importance of permission
- **Lab Setup** — Building your environment

## Practice Challenges

### Challenge 1: Research
Research a recent major data breach and document:
- What happened
- How it could have been prevented
- Lessons learned

### Challenge 2: Lab Setup
Install VirtualBox and set up:
- A Kali Linux VM
- A vulnerable target VM (Metasploitable)

### Challenge 3: CIA Triad Analysis
Choose a real service (like email) and explain:
- How it maintains confidentiality
- How it ensures integrity
- How it provides availability

---

## Next Lesson Preview

In **Lesson 1.2**, we'll explore **Networking Fundamentals** — understanding how data travels across the internet!

---

*Cybersecurity is a critical skill. Let's begin your journey!*`,
            order: 1
          }
        ]
      }
    ]
  },
  {
    id: 'digital-marketing',
    slug: 'digital-marketing-mastery',
    title: 'Digital Marketing Mastery',
    tagline: 'SEO, social media, email, and paid ads - everything to grow online',
    description: `THE definitive digital marketing course. Learn to grow any business or personal brand online.`,
    thumbnail: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800',
    category: 'business',
    difficulty: 'beginner',
    totalLessons: 412,
    totalDuration: 618,
    instructor: 'The Course AI',
    featured: false,
    tags: ['Marketing', 'SEO', 'Social Media', 'Advertising', 'Growth'],
    createdAt: '2024-01-08',
    updatedAt: '2024-01-15',
    modules: []
  },
  {
    id: 'wilderness-survival',
    slug: 'wilderness-survival-complete',
    title: 'Wilderness Survival A-Z',
    tagline: 'From shelter building to foraging - survive anywhere',
    description: `THE definitive survival course. Learn to survive in any wilderness environment with comprehensive techniques.`,
    thumbnail: 'https://images.unsplash.com/photo-1478131143081-80f7f84ca84d?w=800',
    category: 'nature',
    difficulty: 'all-levels',
    totalLessons: 456,
    totalDuration: 684,
    instructor: 'The Course AI',
    featured: false,
    tags: ['Survival', 'Wilderness', 'Nature', 'Safety', 'Camping'],
    createdAt: '2024-01-05',
    updatedAt: '2024-01-15',
    modules: []
  },
  {
    id: 'roblox-game-dev',
    slug: 'roblox-game-development-professional',
    title: 'Roblox Game Development Professional',
    tagline: 'Build profitable games - monetization, analytics, scaling',
    description: `THE definitive Roblox game business course. Learn to build, launch, and monetize successful games.`,
    thumbnail: 'https://images.unsplash.com/photo-1493711662062-fa541f7f3d24?w=800',
    category: 'tech',
    difficulty: 'intermediate',
    totalLessons: 398,
    totalDuration: 597,
    instructor: 'The Course AI',
    featured: false,
    tags: ['Roblox', 'Game Dev', 'Monetization', 'Business', 'Analytics'],
    createdAt: '2024-01-11',
    updatedAt: '2024-01-15',
    modules: []
  }
];

export function getCourseBySlug(slug: string): Course | undefined {
  return courses.find(course => course.slug === slug);
}

export function getLessonById(courseSlug: string, lessonId: string): { course: Course; lesson: Lesson; module: Module } | undefined {
  const course = getCourseBySlug(courseSlug);
  if (!course) return undefined;
  
  for (const module of course.modules) {
    const lesson = module.lessons.find(l => l.id === lessonId);
    if (lesson) {
      return { course, lesson, module };
    }
  }
  return undefined;
}

export function getNextLesson(courseSlug: string, lessonId: string): Lesson | null {
  const course = getCourseBySlug(courseSlug);
  if (!course) return null;
  
  let foundCurrent = false;
  for (const module of course.modules) {
    for (const lesson of module.lessons) {
      if (foundCurrent) return lesson;
      if (lesson.id === lessonId) foundCurrent = true;
    }
  }
  return null;
}

export function getPreviousLesson(courseSlug: string, lessonId: string): Lesson | null {
  const course = getCourseBySlug(courseSlug);
  if (!course) return null;
  
  let previousLesson: Lesson | null = null;
  for (const module of course.modules) {
    for (const lesson of module.lessons) {
      if (lesson.id === lessonId) return previousLesson;
      previousLesson = lesson;
    }
  }
  return null;
}

export const categories = [
  { id: 'tech', name: 'Tech & Development', icon: '💻' },
  { id: 'nature', name: 'Nature & Survival', icon: '🌿' },
  { id: 'business', name: 'Business & Marketing', icon: '💼' },
  { id: 'creative', name: 'Creative Arts', icon: '🎨' },
];
