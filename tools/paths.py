"""Shared locations for the optional asset preparation tools."""
import os
from pathlib import Path

TOOLS = Path(__file__).resolve().parent
ROOT = TOOLS.parent
COURSE = ROOT / 'data/course'
REFERENCE = ROOT / 'data/reference'
MANIFESTS = ROOT / 'data/audio'
SCRIPTS = ROOT / 'assets/js'
AUDIO = ROOT / 'assets/audio'
IMAGES = ROOT / 'assets/images'
CACHE = Path(os.environ.get('MANDARIN_SOURCES', TOOLS / '.sources'))
