import sys
import os
print(f"CWD: {os.getcwd()}")
print(f"sys.path: {sys.path}")
try:
    import tensorflow as tf
    print(f"tf module: {tf}")
    print(f"tf file: {getattr(tf, '__file__', 'None')}")
    print(f"tf path: {getattr(tf, '__path__', 'None')}")
    print(f"TF Version: {tf.__version__}")
except Exception as e:
    print(f"Error: {e}")
