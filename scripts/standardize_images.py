import os

SERIES_DIR = 'public/series'

def standardize_images():
    if not os.path.exists(SERIES_DIR):
        print(f"Directory {SERIES_DIR} does not exist.")
        return

    for series_name in os.listdir(SERIES_DIR):
        series_path = os.path.join(SERIES_DIR, series_name)
        if not os.path.isdir(series_path):
            continue

        print(f"Processing {series_name}...")
        
        # Get all files and sort them to maintain some order
        files = [f for f in os.listdir(series_path) if not f.startswith('.')]
        files.sort()
        
        # Rename to temporary names first to avoid conflicts
        temp_files = []
        for i, filename in enumerate(files):
            ext = os.path.splitext(filename)[1]
            temp_name = f"__temp_{i+1}{ext}"
            old_path = os.path.join(series_path, filename)
            temp_path = os.path.join(series_path, temp_name)
            os.rename(old_path, temp_path)
            temp_files.append((temp_path, i+1, ext))
            
        # Rename to final generic names
        for temp_path, index, ext in temp_files:
            final_name = f"{index}{ext}"
            final_path = os.path.join(series_path, final_name)
            os.rename(temp_path, final_path)
            print(f"  Renamed to {final_name}")

if __name__ == "__main__":
    standardize_images()
