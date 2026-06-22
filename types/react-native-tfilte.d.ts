declare module "react-native-tflite" {
    type RunModelOnImageOptions = {
        path: string;
        imageMean?: number;
        imageStd?: number;
        numResults?: number;
        threshold?: number;
    };

    type Result = {
        label: string;
        confidence: number;
    };

    class Tflite {
        loadModel(
            options: { model: string; labels: string },
            callback: (err: any, res: any) => void
        ): void;

        runModelOnImage(
            options: RunModelOnImageOptions,
            callback: (err: any, res: Result[] | null) => void
        ): void;
    }

    export default Tflite;
}