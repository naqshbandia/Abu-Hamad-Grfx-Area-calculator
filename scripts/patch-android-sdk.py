#!/usr/bin/env python3
"""
Updates Capacitor-generated Android Gradle configuration to compileSdk 35,
AGP 8.7.2, and Gradle 8.9 required by @capgo/capacitor-updater v6.53+.
"""

import re


def replace_in_file(path: str, replacements: list[tuple[str, str]]) -> None:
    with open(path, "r", encoding="utf-8") as f:
        content = f.read()
    for pattern, repl in replacements:
        content = re.sub(pattern, repl, content)
    with open(path, "w", encoding="utf-8") as f:
        f.write(content)


def main() -> None:
    replace_in_file(
        "android/variables.gradle",
        [
            (r"minSdkVersion\s*=\s*\d+", "minSdkVersion = 23"),
            (r"compileSdkVersion\s*=\s*\d+", "compileSdkVersion = 35"),
            (r"targetSdkVersion\s*=\s*\d+", "targetSdkVersion = 35"),
        ],
    )
    replace_in_file(
        "android/build.gradle",
        [
            (
                r"com\.android\.tools\.build:gradle:[0-9.]+",
                "com.android.tools.build:gradle:8.7.2",
            ),
        ],
    )
    replace_in_file(
        "android/gradle/wrapper/gradle-wrapper.properties",
        [
            (r"gradle-[0-9.]+-(?:all|bin)\.zip", "gradle-8.9-all.zip"),
        ],
    )
    print("Patched Android Gradle/SDK configuration to SDK 35 / AGP 8.7.2 / Gradle 8.9.")


if __name__ == "__main__":
    main()
