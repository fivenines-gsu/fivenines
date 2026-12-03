# Lab 01: Beginner Setup Guide

Start here if you have never used Docker or a terminal. By the end, the lab is running on your laptop and you can see it on a dashboard. Then continue with the [lab itself](README.md).

**Time:** 30 to 60 minutes, mostly downloads. **Do this before the workshop**, on a network where large downloads are fine.

## What you need

- A laptop with Windows 10/11, macOS or Linux, where you have **administrator rights**
- At least 8 GB of RAM (recommended) and about 10 GB of free disk space
- An internet connection

## Words you'll see

| Word | Meaning |
|---|---|
| Terminal | A window where you type commands. On Windows use **PowerShell**; on macOS and Linux use **Terminal**. |
| Image | A packaged program with everything it needs |
| Container | A running copy of an image |
| Docker Compose | Starts several containers together from one file |
| Port | A numbered door on your computer where a service listens |

Type commands **one line at a time** and press Enter. Wait for each to finish.

## Step 1: Install Docker

### Windows

1. Open PowerShell **as administrator** (right-click it in the Start menu) and run:
   ```powershell
   wsl --install
   ```
2. Restart your computer.
3. Download **Docker Desktop** from https://www.docker.com/products/docker-desktop/ and install it. Keep the WSL 2 option selected.
4. Open Docker Desktop and wait until it says the engine is running.

### macOS

1. Download **Docker Desktop** from https://www.docker.com/products/docker-desktop/. Choose **Apple silicon** or **Intel** to match your Mac (Apple menu → About This Mac).
2. Drag it to Applications, open it, and wait until the engine is running.

### Linux

Follow the official instructions for your distribution at https://docs.docker.com/engine/install/ (include the Compose plugin). Then follow https://docs.docker.com/engine/install/linux-postinstall/ so you can run `docker` without `sudo`.

### Check it worked

Open a **new** terminal:

```bash
docker compose version
docker run --rm hello-world
```

You should see a version of **2.24 or newer**, then a message that begins "Hello from Docker!".

## Step 2: Get the project

**With Git** (install from https://git-scm.com/downloads if `git --version` fails):

```bash
git clone https://github.com/fivenines-gsu/fivenines.git
cd fivenines/labs/lab-01-containerized-game-server
```

**Without Git:** open https://github.com/fivenines-gsu/fivenines, choose **Code → Download ZIP**, and unzip it. In your terminal, type `cd ` (with a space), drag the `lab-01-containerized-game-server` folder onto the window, and press Enter.

## Step 3: Start the lab

> **Use a trusted network, such as home.** This first version is insecure on purpose: it uses the password `admin` and is reachable by other devices on your network. Don't run it on public or campus Wi-Fi, and stop it when you finish (Step 6).

Docker Desktop must be open. Then:

```bash
docker compose up -d --build
docker compose ps
```

The first run takes several minutes. `ps` should list `fn-gameserver`, `fn-prometheus` and `fn-grafana` as running.

## Step 4: See it on the dashboard

1. Open http://localhost:3000 in your browser.
2. Log in with `admin` / `admin`. If asked to set a new password, choose **Skip**.
3. Open **Dashboards → Five Nines → Game Server (Lab 01)**.

## Step 5: Send some traffic

```bash
docker compose --profile loadtest run --rm loadtest --clients 100 --pps 30 --duration 30
```

This pretends to be 100 players for 30 seconds. Watch the dashboard move. When it ends, the terminal prints a summary.

**You're set up if** all three containers are running, the dashboard changed during the test, and the summary shows a `received` count above 0.

Only ever point load tests at this lab on your own computer.

## Step 6: Stop the lab

```bash
docker compose down -v
```

## If something goes wrong

| What you see | What to try |
|---|---|
| `docker` is not recognized / command not found | Close the terminal and open a new one. Check Docker is installed. |
| `failed to connect to the docker API` or `Cannot connect to the Docker daemon` | Open Docker Desktop and wait for the engine to start. |
| Windows: WSL or virtualization error | Run `wsl --update` and restart. You may need to enable virtualization in your BIOS/UEFI; ask for help. |
| `no configuration file provided` | You're in the wrong folder. `cd` into `lab-01-containerized-game-server`. |
| `port is already allocated` | Another program is using that port. Close it, or see Troubleshooting in the [lab README](README.md). |
| `permission denied` (Linux) | Finish the Linux post-install steps, then log out and back in. |
| Dashboard is empty | Wait 30 seconds, then check that `gameserver` is UP at http://localhost:9090/targets. |

**Still stuck?** Email fivenines.gsu@gmail.com with your operating system, the command you ran and the full error text. Remove any passwords first.

## Next

Continue to [the lab](README.md) at **2. Observe the baseline**. Its `nc` command is optional and does not work in Windows PowerShell; the load test above also checks that the server replies.
