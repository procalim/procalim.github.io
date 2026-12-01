# The photos for Part Six (run in the sandbox): python3 crops.py
# Each recipe's photo is a frame of its video, the owner's clean image, or the owner's photo, cut to the three photo
# shapes the book uses: t 1.36:1 (920x677), w 2.17:1 (920x423), s 3.33:1 (920x276), at 2x. cy is the band's centre.
import json, os, subprocess
V = '/home/user/bk/v'; C = '/home/user/profile/cov'; I = '/home/user/bk/img'
SRC = {
    'crunchwrap': ('img', f'{C}/src-crunchwrap.jpg', 0, .55), 'loaded': ('img', f'{C}/src-loaded.jpg', 0, .55),
    'salad': ('img', f'{C}/src-salad.jpg', 0, .55), 'accordion': ('img', f'{C}/src-accordion.jpg', 0, .55),
    'smashed': ('img', f'{C}/src-smashed.jpg', 0, .55), 'steak': ('img', f'{C}/src-steak.jpg', 0, .55),
    'patties': ('img', f'{C}/src-patties.jpg', 0, .55),
    'ramen': ('vid', f'{V}/ramen.mp4', .85, .6), 'rolls': ('vid', f'{V}/rolls.mp4', .97, .72),
    'shawarma': ('vid', f'{V}/shawarma.mp4', .85, .6), 'skewers': ('vid', f'{V}/skewers.mp4', .85, .62),
    'ribs': ('vid', f'{V}/ribs.mp4', .97, .33), 'pasta': ('vid', f'{V}/pasta.mp4', .85, .58),
    'tacos': ('vid', f'{V}/tacos.mp4', .85, .55), 'nests': ('vid', f'{V}/nests.mp4', .7, .55),
    'chickpea': ('vid', f'{V}/chickpea.mp4', .7, .45), 'honey': ('vid', f'{V}/honey.mp4', .85, .55),
    'panchoc': ('vid', f'{V}/panchoc.mp4', .85, .5), 'lantern': ('vid', f'{V}/lantern.mp4', .85, .6),
    'chain': ('vid', f'{V}/chain.mp4', .85, .6), 'braid': ('vid', f'{V}/braid.mp4', .85, .62),
    'hashbrown': ('vid', f'{V}/hashbrown.mp4', .85, .72), 'ringbox': ('vid', f'{V}/ringbox.mp4', .7, .6),
    'volcano': ('vid', f'{V}/volcano.mp4', .85, .55), 'clam': ('vid', f'{V}/clam.mp4', .85, .6),
    'cubes': ('vid', f'{V}/cubes.mp4', .5, .55),
}
for k in ['sweet-potato-steak-bites', 'crispy-rice-tostadas-seared-tuna', 'falafel-cups-hummus-shawarma', 'eggplant-chicken-buns',
          'chicken-crust-grid-pizza', 'potato-dill-flatbreads-tuna-egg', 'sweet-potato-flatbreads-chicken-pecan', 'spinach-lentil-crinkle']:
    SRC['img_' + k] = ('img', f'{I}/{k}.jpg', 0, .5)
OV = json.load(open('crop-override.json')) if os.path.exists('crop-override.json') else {}
SHAPES = {'t': (1840, 1354), 'w': (1840, 846), 's': (1840, 552)}
os.makedirs('photos', exist_ok=True); os.makedirs('frames', exist_ok=True)
for key, (kind, src, f, cy) in SRC.items():
    f, cy = OV.get(key, [f, cy])
    full = f'frames/{key}.png'
    if kind == 'vid':
        d = float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', src], capture_output=True, text=True).stdout)
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', f'{d * f:.3f}', '-i', src, '-frames:v', '1', full], check=True)
    else:
        subprocess.run(['convert', src, full], check=True)
    W, H = map(int, subprocess.run(['identify', '-format', '%w %h', full], capture_output=True, text=True).stdout.split())
    for v, (ow, oh) in SHAPES.items():
        ch = round(W * oh / ow)
        if ch > H:                       # a wide source (the 4:3 photos): full height, cut the width instead
            cw, ch = round(H * ow / oh), H; x, y = (W - cw) // 2, 0
        else:
            cw = W; x = 0; y = min(max(round(H * cy - ch / 2), 0), H - ch)
        subprocess.run(['convert', full, '-crop', f'{cw}x{ch}+{x}+{y}', '+repage', '-resize', f'{ow}x{oh}!', '-quality', '86',
                        f'photos/{key}_{v}.jpg'], check=True)
    print(key, W, H)
# the divider: the onion volcano, 1.5:1
src = 'frames/volcano.png'; W, H = map(int, subprocess.run(['identify', '-format', '%w %h', src], capture_output=True, text=True).stdout.split())
ch = round(W / 1.5); y = min(max(round(H * .55 - ch / 2), 0), H - ch)
subprocess.run(['convert', src, '-crop', f'{W}x{ch}+0+{y}', '+repage', '-resize', '1100x733!', '-quality', '88', 'photos/divider.jpg'], check=True)

# Part Seven's divider: the steak, sliced (doneness), 1.5:1
src = f'{C}/src-steak.jpg'; W, H = map(int, subprocess.run(['identify', '-format', '%w %h', src], capture_output=True, text=True).stdout.split())
ch = round(W / 1.5); y = min(max(round(H * .55 - ch / 2), 0), H - ch)
subprocess.run(['convert', src, '-crop', f'{W}x{ch}+0+{y}', '+repage', '-resize', '1100x733!', '-quality', '88', 'photos/divider7.jpg'], check=True)
