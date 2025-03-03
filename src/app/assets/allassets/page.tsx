"use client";
import { useModal } from "@/store/features/modal/hooks";
import { AssetTable } from "./table/AssetTable";
import { useAsset } from "@/hooks/useAsset";

export default function AllAssetPage() {

  return (
    <>
      <AssetTable  />
    </>
  );
}
