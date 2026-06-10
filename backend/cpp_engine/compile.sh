#!/bin/bash

# Compile the C++ file into WebAssembly using Embind
emcc -O3 --bind cpp_engine/game_logic.cpp -o wasm_build/game.js \
  -s WASM=1 \
  -s ALLOW_MEMORY_GROWTH=1 \
  -s NODEJS_CATCH_EXIT=0 \
  -s EXPORTED_RUNTIME_METHODS=['ccall','cwrap']

echo "⚡ C++ Engine successfully compiled to WebAssembly! Check wasm_build/"