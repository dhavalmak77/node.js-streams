# Generates a dummy text file of approximately 80 MB

filename = "dummy_80mb.txt"
target_size_bytes = 80 * 1024 * 1024  # 80 MB

chunk = "Lorem ipsum dolor sit amet, consectetur adipiscing elit.\n"
chunk_size = len(chunk)

with open(filename, "w") as f:
    written = 0
    while written < target_size_bytes:
        f.write(chunk)
        written += chunk_size

print(f"Generated file '{filename}' with size ~80 MB.")
