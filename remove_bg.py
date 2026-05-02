from PIL import Image

def is_background(pixel):
    r, g, b, a = pixel
    if a < 10:
        return True
    if abs(r - g) < 20 and abs(r - b) < 20 and r > 190:
        return True
    return False

def remove_background(image_path, out_path):
    img = Image.open(image_path).convert("RGBA")
    pixels = img.load()
    width, height = img.size
    
    stack = []
    queued = set()
    
    for x in range(width):
        stack.append((x, 0))
        stack.append((x, height - 1))
        queued.add((x, 0))
        queued.add((x, height - 1))
    for y in range(height):
        stack.append((0, y))
        stack.append((width - 1, y))
        queued.add((0, y))
        queued.add((width - 1, y))
        
    while stack:
        x, y = stack.pop()
        
        if is_background(pixels[x, y]):
            pixels[x, y] = (0, 0, 0, 0)
            
            for dx in [-1, 0, 1]:
                for dy in [-1, 0, 1]:
                    if dx == 0 and dy == 0:
                        continue
                    nx, ny = x + dx, y + dy
                    if 0 <= nx < width and 0 <= ny < height:
                        if (nx, ny) not in queued:
                            queued.add((nx, ny))
                            stack.append((nx, ny))

    img.save(out_path)
    print("Saved transparent logo.")

if __name__ == '__main__':
    remove_background("src/assets/logo-icon.png", "src/assets/logo-transparent.png")
