import * as THREE from "three";
import { DRACOLoader, GLTF, GLTFLoader } from "three-stdlib";
import { setCharTimeline, setAllTimeline } from "../../utils/GsapScroll";
import { decryptFile } from "./decrypt";

const setCharacter = (
  renderer: THREE.WebGLRenderer,
  scene: THREE.Scene,
  camera: THREE.PerspectiveCamera
) => {
  const loader = new GLTFLoader();
  const dracoLoader = new DRACOLoader();
  dracoLoader.setDecoderPath("/draco/");
  loader.setDRACOLoader(dracoLoader);

  const loadCharacter = () => {
    return new Promise<GLTF | null>(async (resolve, reject) => {
      try {
        const encryptedBlob = await decryptFile(
          "/models/character.enc",
          "Character3D#@"
        );
        const blobUrl = URL.createObjectURL(new Blob([encryptedBlob]));

        let character: THREE.Object3D;
        loader.load(
          blobUrl,
          async (gltf) => {
            character = gltf.scene;
            await renderer.compileAsync(character, camera, scene);
            character.traverse((child: any) => {
              if (child.isMesh) {
                const mesh = child as THREE.Mesh;
                child.castShadow = true;
                child.receiveShadow = true;
                mesh.frustumCulled = true;

                // Colorize character clothes, body, hair, and accessories
                if (mesh.material) {
                  const matName = (mesh.material as any).name?.toLowerCase() || "";
                  const meshName = mesh.name?.toLowerCase() || "";

                  // Clothing / Hoodie / Shirt / Torso
                  if (
                    meshName.includes("shirt") ||
                    meshName.includes("cloth") ||
                    meshName.includes("body") ||
                    meshName.includes("torso") ||
                    meshName.includes("jacket") ||
                    meshName.includes("top") ||
                    matName.includes("shirt") ||
                    matName.includes("cloth")
                  ) {
                    mesh.material = new THREE.MeshStandardMaterial({
                      color: new THREE.Color("#7c3aed"), // Vibrant Indigo/Purple Hoodie
                      roughness: 0.4,
                      metalness: 0.2,
                    });
                  } 
                  // Pants / Bottoms / Legs
                  else if (
                    meshName.includes("pant") ||
                    meshName.includes("leg") ||
                    meshName.includes("trouser") ||
                    meshName.includes("bottom") ||
                    matName.includes("pant") ||
                    matName.includes("leg")
                  ) {
                    mesh.material = new THREE.MeshStandardMaterial({
                      color: new THREE.Color("#1e1b4b"), // Deep Navy Pants
                      roughness: 0.6,
                      metalness: 0.1,
                    });
                  }
                  // Shoes / Footwear
                  else if (
                    meshName.includes("shoe") ||
                    meshName.includes("foot") ||
                    matName.includes("shoe")
                  ) {
                    mesh.material = new THREE.MeshStandardMaterial({
                      color: new THREE.Color("#38bdf8"), // Bright Electric Blue Accent Shoes
                      roughness: 0.3,
                      metalness: 0.5,
                    });
                  }
                  // Hair / Cap
                  else if (
                    meshName.includes("hair") ||
                    meshName.includes("head") ||
                    matName.includes("hair")
                  ) {
                    mesh.material = new THREE.MeshStandardMaterial({
                      color: new THREE.Color("#312e81"), // Dark Indigo Hair
                      roughness: 0.5,
                    });
                  }
                  // Desk / Table / Laptop / Props
                  else if (
                    meshName.includes("plane") ||
                    meshName.includes("desk") ||
                    meshName.includes("table") ||
                    meshName.includes("monitor")
                  ) {
                    if (mesh.material instanceof THREE.MeshStandardMaterial) {
                      mesh.material.roughness = 0.3;
                    }
                  }
                }
              }
            });
            resolve(gltf);
            setCharTimeline(character, camera);
            setAllTimeline();
            const footR = character.getObjectByName("foot.R") || character.getObjectByName("footR");
            const footL = character.getObjectByName("foot.L") || character.getObjectByName("footL");
            if (footR) footR.position.y = 3.36;
            if (footL) footL.position.y = 3.36;
            dracoLoader.dispose();
          },
          undefined,
          (error) => {
            console.error("Error loading GLTF model:", error);
            reject(error);
          }
        );
      } catch (err) {
        reject(err);
        console.error(err);
      }
    });
  };

  return { loadCharacter };
};

export default setCharacter;
