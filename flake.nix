{
  description = "Sitio de Bandatos (Jekyll)";

  inputs.nixpkgs.url = "github:NixOS/nixpkgs/nixos-unstable";

  outputs = { self, nixpkgs }:
    let
      systems = [ "x86_64-linux" "aarch64-linux" "x86_64-darwin" "aarch64-darwin" ];
      forAll = f: nixpkgs.lib.genAttrs systems (s: f nixpkgs.legacyPackages.${s});
    in {
      devShells = forAll (pkgs: {
        default = pkgs.mkShell {
          packages = [ pkgs.ruby pkgs.bundler pkgs.git ];
          shellHook = ''
            # Gemas dentro del proyecto (ya ignorado en .gitignore: vendor).
            export BUNDLE_PATH="$PWD/vendor/bundle"
          '';
        };
      });
    };
}
